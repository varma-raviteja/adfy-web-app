import express from 'express'
import { requireAuth } from '../middleware/auth.js'
import Notification from '../models/Notification.js'
import Payment from '../models/Payment.js'
import Plan from '../models/Plan.js'
import SongOrder from '../models/SongOrder.js'

const router = express.Router()

router.post('/create-checkout-session', requireAuth, async (req, res) => {
  const { orderId, card } = req.body
  const order = await SongOrder.findById(orderId)

  if (!order) {
    return res.status(404).json({ message: 'Order not found' })
  }

  if (order.userId.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Access denied' })
  }

  const plan = await Plan.findOne({ id: order.plan })
  if (!plan) {
    return res.status(404).json({ message: 'Plan not found for this order' })
  }

  const digits = String(card?.number || '').replace(/\D/g, '')
  const cvv = String(card?.cvv || '').replace(/\D/g, '')
  const expMonth = String(card?.expMonth || '').padStart(2, '0')
  const expYear = String(card?.expYear || '')

  if (!card?.cardholderName || digits.length < 12 || digits.length > 19 || cvv.length < 3 || cvv.length > 4 || !expMonth || !expYear) {
    return res.status(400).json({ message: 'Valid card details are required' })
  }

  const monthNumber = Number(expMonth)
  const yearNumber = Number(expYear.length === 2 ? `20${expYear}` : expYear)
  const now = new Date()
  const expiry = new Date(yearNumber, monthNumber)
  if (monthNumber < 1 || monthNumber > 12 || Number.isNaN(yearNumber) || expiry <= now) {
    return res.status(400).json({ message: 'Card expiry must be in the future' })
  }

  const brand = digits.startsWith('4') ? 'Visa' : digits.startsWith('5') ? 'Mastercard' : 'Card'

  const payment = await Payment.create({
    userId: req.user._id,
    orderId: order._id,
    providerOrderId: `mock_order_${Date.now()}`,
    amount: plan.price,
    currency: plan.currency,
    plan: plan.id,
    status: 'authorized',
    paymentMethod: {
      brand,
      last4: digits.slice(-4),
      expMonth,
      expYear: String(yearNumber),
      cardholderName: card.cardholderName,
    },
  })

  order.paymentId = payment._id
  order.status = 'writing_song'
  await order.save()

  res.status(201).json({
    payment,
    checkoutUrl: `http://localhost:${process.env.PORT || 4000}/api/payments/mock-success/${payment._id}`,
  })
})

router.get('/mock-success/:paymentId', async (req, res) => {
  const existing = await Payment.findById(req.params.paymentId)
  if (!existing) {
    return res.status(404).json({ message: 'Payment not found' })
  }

  const order = await SongOrder.findById(existing.orderId)
  if (!order) {
    return res.status(404).json({ message: 'Order not found' })
  }

  if (!['initial_draft', 'ready'].includes(order.status)) {
    return res.status(409).json({ message: 'Payment can be confirmed after the song preview is ready' })
  }

  const payment = await Payment.findByIdAndUpdate(
    req.params.paymentId,
    {
      $set: {
        status: 'paid',
        providerPaymentId: `mock_pay_${Date.now()}`,
        receiptUrl: `http://localhost:${process.env.PORT || 4000}/mock-receipts/${req.params.paymentId}`,
      },
    },
    { new: true }
  )

  order.status = 'final_draft'
  await order.save()

  await Notification.create({
    type: 'payment_confirmed',
    title: 'Payment confirmed',
    message: `${order.senderName} confirmed payment for ${order.orderNumber}. Upload the final song.`,
    orderId: order._id,
  })

  res.json({ message: 'Payment confirmed. Final song requested.', payment })
})

router.post('/webhook', async (req, res) => {
  res.json({ received: true, note: 'Mock webhook endpoint. Connect Stripe/Razorpay here later.' })
})

router.get('/:orderId', requireAuth, async (req, res) => {
  const order = await SongOrder.findById(req.params.orderId)
  if (!order) {
    return res.status(404).json({ message: 'Order not found' })
  }

  if (req.user.role !== 'admin' && order.userId.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Access denied' })
  }

  const payment = await Payment.findOne({ orderId: order._id })
  res.json({ payment })
})

router.post('/:paymentId/refund', requireAuth, async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required' })
  }

  const payment = await Payment.findByIdAndUpdate(
    req.params.paymentId,
    { $set: { status: 'refunded' } },
    { new: true }
  )

  if (!payment) {
    return res.status(404).json({ message: 'Payment not found' })
  }

  res.json({ payment })
})

export default router
