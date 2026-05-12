import express from 'express'
import { getAudioSignedUrl } from '../config/s3.js'
import { requireAuth } from '../middleware/auth.js'
import Notification from '../models/Notification.js'
import SongOrder from '../models/SongOrder.js'

const router = express.Router()

function makeOrderNumber() {
  return `ADH-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`
}

router.post('/', requireAuth, async (req, res) => {
  const {
    recipientName,
    senderName,
    senderEmail,
    occasion,
    relationship,
    story,
    favoriteMemory,
    traits,
    musicStyle,
    mood,
    language,
    plan,
    deliveryDate,
  } = req.body

  if (!recipientName || !senderName || !senderEmail || !relationship || !story || !musicStyle || !mood) {
    return res.status(400).json({ message: 'Missing required song order fields' })
  }

  if (!/^\S+@\S+\.\S+$/.test(senderEmail)) {
    return res.status(400).json({ message: 'Enter a valid email address' })
  }

  const today = new Date().toISOString().slice(0, 10)
  if (!deliveryDate || deliveryDate <= today) {
    return res.status(400).json({ message: 'Delivery date must be after today' })
  }

  const order = await SongOrder.create({
    userId: req.user._id,
    orderNumber: makeOrderNumber(),
    recipientName,
    senderName,
    senderEmail,
    occasion,
    relationship,
    story,
    favoriteMemory,
    traits,
    musicStyle,
    mood,
    language,
    plan,
    deliveryDate,
  })

  await Notification.create({
    type: 'order_received',
    title: 'New song order received',
    message: `${senderName} ordered a ${plan || 'standard'} song for ${recipientName}.`,
    orderId: order._id,
  })

  res.status(201).json({ order })
})

router.get('/me', requireAuth, async (req, res) => {
  const orders = await SongOrder.find({ userId: req.user._id })
    .populate('paymentId')
    .populate('songId')
    .sort({ createdAt: -1 })

  res.json({ orders })
})

router.get('/track/:orderNumber', async (req, res) => {
  const order = await SongOrder.findOne({
    orderNumber: req.params.orderNumber.trim().toUpperCase(),
  })
    .select('orderNumber recipientName senderName senderEmail occasion musicStyle mood deliveryDate status revisionComments createdAt updatedAt')
    .populate('paymentId', 'status amount currency paymentMethod')
    .populate('songId', 'title audioUrl audioKey audioBucket status')

  if (!order) {
    return res.status(404).json({ message: 'Order not found' })
  }

  const orderObject = order.toObject()
  if (orderObject.songId?.audioKey) {
    orderObject.songId.signedAudioUrl = await getAudioSignedUrl(orderObject.songId.audioKey)
  }

  res.json({ order: orderObject })
})

router.post('/track/:orderNumber/revision', async (req, res) => {
  const { comment } = req.body
  const order = await SongOrder.findOne({
    orderNumber: req.params.orderNumber.trim().toUpperCase(),
  })

  if (!order) {
    return res.status(404).json({ message: 'Order not found' })
  }

  if (!['initial_draft', 'ready'].includes(order.status)) {
    return res.status(409).json({ message: 'Comments can be added only after the song preview is ready' })
  }

  if (!comment?.trim()) {
    return res.status(400).json({ message: 'Comment is required' })
  }

  order.status = 'writing_song'
  order.revisionComments.push({ comment: comment.trim() })
  await order.save()

  await Notification.create({
    type: 'revision_requested',
    title: 'Revision requested',
    message: `${order.senderName} requested changes for ${order.orderNumber}.`,
    orderId: order._id,
  })

  res.json({ order })
})

router.get('/:id', requireAuth, async (req, res) => {
  const order = await SongOrder.findById(req.params.id).populate('paymentId').populate('songId')

  if (!order) {
    return res.status(404).json({ message: 'Order not found' })
  }

  if (req.user.role !== 'admin' && order.userId.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Access denied' })
  }

  res.json({ order })
})

router.patch('/:id', requireAuth, async (req, res) => {
  const order = await SongOrder.findById(req.params.id)

  if (!order) {
    return res.status(404).json({ message: 'Order not found' })
  }

  if (order.userId.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Access denied' })
  }

  if (!['draft', 'pending_payment'].includes(order.status)) {
    return res.status(409).json({ message: 'Only draft or unpaid orders can be edited' })
  }

  const editable = [
    'recipientName',
    'senderName',
    'senderEmail',
    'occasion',
    'relationship',
    'story',
    'favoriteMemory',
    'traits',
    'musicStyle',
    'mood',
    'language',
    'plan',
    'deliveryDate',
  ]

  editable.forEach((field) => {
    if (req.body[field] !== undefined) {
      order[field] = req.body[field]
    }
  })

  await order.save()
  res.json({ order })
})

router.post('/:id/revision', requireAuth, async (req, res) => {
  const { comment } = req.body
  const order = await SongOrder.findById(req.params.id)

  if (!order) {
    return res.status(404).json({ message: 'Order not found' })
  }

  if (order.userId.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Access denied' })
  }

  if (order.status !== 'initial_draft') {
    return res.status(409).json({ message: 'Revisions can only be requested from the song preview' })
  }

  if (!comment?.trim()) {
    return res.status(400).json({ message: 'Revision comment is required' })
  }

  order.status = 'writing_song'
  order.revisionComments.push({ comment: comment.trim() })
  await order.save()

  await Notification.create({
    type: 'revision_requested',
    title: 'Revision requested',
    message: `${order.senderName} requested changes for ${order.orderNumber}.`,
    orderId: order._id,
  })

  res.json({ order })
})

export default router
