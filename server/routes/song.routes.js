import express from 'express'
import { requireAuth } from '../middleware/auth.js'
import Song from '../models/Song.js'
import SongOrder from '../models/SongOrder.js'

const router = express.Router()

router.get('/order/:orderId', requireAuth, async (req, res) => {
  const order = await SongOrder.findById(req.params.orderId)
  if (!order) {
    return res.status(404).json({ message: 'Order not found' })
  }

  if (req.user.role !== 'admin' && order.userId.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Access denied' })
  }

  const song = await Song.findOne({ orderId: order._id })
  res.json({ song })
})

router.get('/:id', requireAuth, async (req, res) => {
  const song = await Song.findById(req.params.id)
  if (!song) {
    return res.status(404).json({ message: 'Song not found' })
  }

  if (req.user.role !== 'admin' && song.userId.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Access denied' })
  }

  res.json({ song })
})

export default router
