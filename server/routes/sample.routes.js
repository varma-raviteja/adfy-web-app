import express from 'express'
import Sample from '../models/Sample.js'

const router = express.Router()

router.get('/', async (req, res) => {
  const samples = await Sample.find({ active: true }).sort({ createdAt: -1 })
  res.json({ samples })
})

export default router
