import express from 'express'
import multer from 'multer'
import { randomUUID } from 'crypto'
import { uploadAudioToS3 } from '../config/s3.js'
import { requireAdmin, requireAuth } from '../middleware/auth.js'
import Notification from '../models/Notification.js'
import Payment from '../models/Payment.js'
import Song from '../models/Song.js'
import SongOrder from '../models/SongOrder.js'
import User from '../models/User.js'

const router = express.Router()
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 25 * 1024 * 1024 } })

router.use(requireAuth, requireAdmin)

router.get('/notifications', async (req, res) => {
  const notifications = await Notification.find().populate('orderId').sort({ createdAt: -1 })
  res.json({ notifications })
})

router.get('/orders', async (req, res) => {
  const orders = await SongOrder.find()
    .populate('userId', 'name email')
    .populate('paymentId')
    .populate('songId')
    .sort({ createdAt: -1 })

  res.json({ orders })
})

router.get('/orders/:id', async (req, res) => {
  const order = await SongOrder.findById(req.params.id)
    .populate('userId', 'name email phone')
    .populate('paymentId')
    .populate('songId')

  if (!order) {
    return res.status(404).json({ message: 'Order not found' })
  }

  res.json({ order })
})

router.patch('/orders/:id/status', async (req, res) => {
  const { status } = req.body
  const order = await SongOrder.findByIdAndUpdate(req.params.id, { $set: { status } }, { new: true })

  if (!order) {
    return res.status(404).json({ message: 'Order not found' })
  }

  res.json({ order })
})

router.post('/songs/upload', upload.single('audio'), async (req, res) => {
  const { orderId, title, lyrics, durationSeconds, status = 'approved' } = req.body
  const order = await SongOrder.findById(orderId)

  if (!order) {
    return res.status(404).json({ message: 'Order not found' })
  }

  if (!req.file) {
    return res.status(400).json({ message: 'Audio file is required as form field "audio"' })
  }

  const safeName = req.file.originalname.replace(/[^a-z0-9. -]/gi, '').replace(/\s+/g, '-')
  const key = `songs/${order.orderNumber}/${Date.now()}-${randomUUID()}-${safeName}`
  const uploadedAudio = await uploadAudioToS3({
    buffer: req.file.buffer,
    contentType: req.file.mimetype,
    key,
  })

  const song = await Song.create({
    orderId: order._id,
    userId: order.userId,
    title,
    audioUrl: uploadedAudio.uri,
    audioKey: uploadedAudio.key,
    audioBucket: uploadedAudio.bucket,
    lyrics,
    durationSeconds,
    uploadedByAdminId: req.user._id,
    status,
  })

  order.songId = song._id
  order.status = status === 'delivered' ? 'delivered' : 'initial_draft'
  await order.save()

  res.status(201).json({ song, order })
})

router.patch('/songs/:id', async (req, res) => {
  const editable = ['title', 'audioUrl', 'wavUrl', 'coverArtUrl', 'videoUrl', 'durationSeconds', 'lyrics', 'status']
  const patch = {}

  editable.forEach((field) => {
    if (req.body[field] !== undefined) {
      patch[field] = req.body[field]
    }
  })

  const song = await Song.findByIdAndUpdate(req.params.id, { $set: patch }, { new: true })
  if (!song) {
    return res.status(404).json({ message: 'Song not found' })
  }

  res.json({ song })
})

router.delete('/songs/:id', async (req, res) => {
  const song = await Song.findByIdAndDelete(req.params.id)
  if (!song) {
    return res.status(404).json({ message: 'Song not found' })
  }

  await SongOrder.findByIdAndUpdate(song.orderId, { $unset: { songId: '' }, $set: { status: 'in_progress' } })
  res.json({ message: 'Song deleted' })
})

router.get('/payments', async (req, res) => {
  const payments = await Payment.find().populate('userId', 'name email').populate('orderId').sort({ createdAt: -1 })
  res.json({ payments })
})

router.get('/users', async (req, res) => {
  const users = await User.find().select('-passwordHash').sort({ createdAt: -1 })
  res.json({ users })
})

export default router
