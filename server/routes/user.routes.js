import express from 'express'
import { requireAuth } from '../middleware/auth.js'
import User from '../models/User.js'

const router = express.Router()

router.get('/me', requireAuth, (req, res) => {
  res.json({ user: req.user })
})

router.patch('/me', requireAuth, async (req, res) => {
  const { name, phone } = req.body
  const user = await User.findByIdAndUpdate(
    req.user._id,
    { $set: { ...(name && { name }), ...(phone && { phone }) } },
    { new: true }
  ).select('-passwordHash')

  res.json({ user })
})

export default router
