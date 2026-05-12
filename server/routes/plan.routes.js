import express from 'express'
import Plan from '../models/Plan.js'

const router = express.Router()

router.get('/', async (req, res) => {
  const plans = await Plan.find({ active: true }).sort({ price: 1 })
  res.json({ plans })
})

router.get('/:id', async (req, res) => {
  const plan = await Plan.findOne({ id: req.params.id, active: true })
  if (!plan) {
    return res.status(404).json({ message: 'Plan not found' })
  }

  res.json({ plan })
})

export default router
