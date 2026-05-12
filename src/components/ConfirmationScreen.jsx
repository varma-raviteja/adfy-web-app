import { useEffect, useId, useRef, useState } from 'react'
import { createMockPayment, requestRevision } from '../lib/api'

const TRACKER_STEPS = [
  { id: 'form_submitted', label: 'Form Submitted' },
  { id: 'writing_song', label: 'Writing Song' },
  { id: 'initial_draft', label: 'Song Preview' },
  { id: 'final_draft', label: 'Final Song' },
  { id: 'delivered', label: 'Order Delivered' },
]

const STEP_INDEX = {
  form_submitted: 0,
  payment_authorized: 1,
  writing_song: 1,
  revision_requested: 1,
  initial_draft: 2,
  ready: 2,
  final_draft: 3,
  delivered: 4,
}

function Confetti() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles = Array.from({ length: 120 }, () => ({
      x: Math.random() * canvas.width,
      y: -10,
      r: 4 + Math.random() * 6,
      d: 2 + Math.random() * 4,
      color: ['#F7941D', '#E91E8C', '#6B3FA0', '#FFD700', '#FF6B6B'][Math.floor(Math.random() * 5)],
      tilt: Math.random() * 10 - 10,
      tiltAngle: 0,
      tiltAngleInc: (Math.random() * 0.07) + 0.05,
    }))

    let frame
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        ctx.beginPath()
        ctx.lineWidth = p.r / 2
        ctx.strokeStyle = p.color
        ctx.moveTo(p.x + p.tilt + p.r / 4, p.y)
        ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 4)
        ctx.stroke()

        p.tiltAngle += p.tiltAngleInc
        p.y += (Math.cos(p.d) + 1 + p.r / 2) / 2
        p.tilt = Math.sin(p.tiltAngle) * 12

        if (p.y > canvas.height) {
          p.y = -10
          p.x = Math.random() * canvas.width
        }
      })
      frame = requestAnimationFrame(draw)
    }
    draw()
    const timeout = setTimeout(() => cancelAnimationFrame(frame), 5000)
    return () => { cancelAnimationFrame(frame); clearTimeout(timeout) }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-40"
    />
  )
}

export default function ConfirmationScreen({ orderData, onReset }) {
  const generatedId = useId().replace(/[^a-z0-9]/gi, '').toUpperCase()
  const [order, setOrder] = useState(orderData)
  const [payment, setPayment] = useState(orderData?.payment)
  const [card, setCard] = useState({
    cardholderName: '',
    number: '',
    expMonth: '',
    expYear: '',
    cvv: '',
  })
  const [revisionComment, setRevisionComment] = useState('')
  const [message, setMessage] = useState('')
  const [isBusy, setIsBusy] = useState(false)
  const orderId = order?.orderNumber || `ADH-${generatedId}`
  const activeStep = STEP_INDEX[order?.status] ?? 0

  const handleSavePayment = async () => {
    try {
      setIsBusy(true)
      setMessage('')
      const result = await createMockPayment(order._id, card)
      setPayment(result.payment)
      setOrder(prev => ({ ...prev, status: 'writing_song', paymentId: result.payment._id }))
      setMessage('Payment option saved. Your order moved to Writing Song.')
    } catch (error) {
      setMessage(error.message || 'Could not save payment option.')
    } finally {
      setIsBusy(false)
    }
  }

  const handleRequestRevision = async () => {
    try {
      setIsBusy(true)
      setMessage('')
      const result = await requestRevision(order._id, revisionComment)
      setOrder(result.order)
      setRevisionComment('')
      setMessage('Revision sent. Your order moved back to Writing Song.')
    } catch (error) {
      setMessage(error.message || 'Could not send revision.')
    } finally {
      setIsBusy(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50">
      <Confetti />

      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl p-8 md:p-10 text-center z-50 max-h-[95vh] overflow-y-auto">
        {/* Success icon */}
        <div className="w-24 h-24 rounded-full gradient-bg flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-pink-300/40 floating">
          <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        {/* Heading */}
        <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
          Your Song is Being Crafted! 🎵
        </h2>
        <p className="text-gray-500 mb-8 leading-relaxed">
          We've received your order and our AI is already composing something magical for{' '}
          <span className="font-semibold text-pink-600">{order?.recipientName || 'your recipient'}</span>.
        </p>

        <div className="mb-6">
          <div className="grid grid-cols-5 gap-2">
            {TRACKER_STEPS.map((step, index) => {
              const isActive = index <= activeStep
              return (
                <div key={step.id} className="text-center">
                  <div className={`h-2 rounded-full mb-2 ${isActive ? 'gradient-bg' : 'bg-gray-200'}`} />
                  <div className={`text-[11px] font-bold ${isActive ? 'text-pink-600' : 'text-gray-400'}`}>
                    {step.label}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Order details */}
        <div className="bg-gray-50 rounded-2xl p-5 mb-6 text-left">
          <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Order Summary</div>
          <div className="space-y-2">
            {[
              { label: 'Order ID', value: orderId },
              { label: 'For', value: order?.recipientName },
              { label: 'From', value: order?.senderName },
              { label: 'Email', value: order?.senderEmail },
              { label: 'Occasion', value: order?.occasion },
              { label: 'Music Style', value: order?.musicStyle },
              { label: 'Payment', value: payment?.paymentMethod ? `${payment.paymentMethod.brand} ending ${payment.paymentMethod.last4}` : payment?.status || 'Not saved yet' },
              { label: 'Requested Date', value: order?.deliveryDate },
            ].map(row => (
              <div key={row.label} className="flex items-center justify-between text-sm">
                <span className="text-gray-500">{row.label}</span>
                <span className="font-semibold text-gray-800">{row.value || '—'}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-pink-200 rounded-2xl p-4 mb-6 text-left">
          <div className="text-xs font-bold text-pink-600 uppercase tracking-wider mb-2">Payment Option</div>
          <p className="text-sm text-gray-600 mb-3">
            Save your payment option now. We will only charge it when the admin marks your order delivered.
          </p>
          {!payment && (
            <div className="grid sm:grid-cols-2 gap-3 mb-4">
              <input
                value={card.cardholderName}
                onChange={e => setCard(prev => ({ ...prev, cardholderName: e.target.value }))}
                className="sm:col-span-2 border-2 border-gray-200 rounded-2xl px-4 py-3 text-sm text-gray-800"
                placeholder="Name on card"
              />
              <input
                value={card.number}
                onChange={e => setCard(prev => ({ ...prev, number: e.target.value }))}
                className="sm:col-span-2 border-2 border-gray-200 rounded-2xl px-4 py-3 text-sm text-gray-800"
                placeholder="Card number"
                inputMode="numeric"
              />
              <input
                value={card.expMonth}
                onChange={e => setCard(prev => ({ ...prev, expMonth: e.target.value }))}
                className="border-2 border-gray-200 rounded-2xl px-4 py-3 text-sm text-gray-800"
                placeholder="MM"
                inputMode="numeric"
                maxLength={2}
              />
              <input
                value={card.expYear}
                onChange={e => setCard(prev => ({ ...prev, expYear: e.target.value }))}
                className="border-2 border-gray-200 rounded-2xl px-4 py-3 text-sm text-gray-800"
                placeholder="YYYY"
                inputMode="numeric"
                maxLength={4}
              />
              <input
                value={card.cvv}
                onChange={e => setCard(prev => ({ ...prev, cvv: e.target.value }))}
                className="border-2 border-gray-200 rounded-2xl px-4 py-3 text-sm text-gray-800"
                placeholder="CVV"
                inputMode="numeric"
                maxLength={4}
              />
            </div>
          )}
          <button
            onClick={handleSavePayment}
            disabled={isBusy || !!payment}
            className={`rounded-full px-5 py-2.5 text-sm font-bold ${
              payment ? 'bg-gray-100 text-gray-400' : 'btn-gradient shadow-lg shadow-pink-200/40'
            }`}
          >
            {payment ? 'Payment Option Saved' : 'Save Payment Option'}
          </button>
        </div>

        {order?.status === 'initial_draft' && (
          <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4 mb-6 text-left">
            <div className="text-xs font-bold text-orange-600 uppercase tracking-wider mb-2">Need Changes?</div>
            <textarea
              rows={3}
              value={revisionComment}
              onChange={e => setRevisionComment(e.target.value)}
              className="w-full border-2 rounded-2xl px-4 py-3 text-sm text-gray-800 border-orange-200 bg-white"
              placeholder="Tell us what to change in the song..."
            />
            <button
              onClick={handleRequestRevision}
              disabled={isBusy}
              className="mt-3 rounded-full px-5 py-2.5 text-sm font-bold bg-gray-900 text-white"
            >
              Send Back to Song Writing
            </button>
          </div>
        )}

        {message && <p className="text-sm text-pink-600 mb-4">{message}</p>}

        {/* What's next */}
        <div className="bg-gradient-to-r from-orange-50 to-pink-50 border border-pink-200 rounded-2xl p-4 mb-6 text-left">
          <div className="text-xs font-bold text-pink-600 uppercase tracking-wider mb-3">What Happens Next?</div>
          <div className="space-y-2">
            {[
              { emoji: '📧', text: 'The admin team has been notified.' },
              { emoji: '🎼', text: 'Your order moves into Writing Song.' },
              { emoji: '🎧', text: 'You can request changes from the song preview.' },
              { emoji: '💳', text: 'Payment is charged only after delivery.' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-sm text-gray-700">
                <span>{item.emoji}</span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={onReset}
            className="flex-1 btn-gradient rounded-full py-3.5 text-sm font-bold shadow-lg shadow-pink-200/40"
          >
            <span>🎵 Create Another Song</span>
          </button>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex-1 rounded-full py-3.5 text-sm font-bold border-2 border-gray-200 text-gray-700 hover:border-pink-300 transition-colors"
          >
            Back to Home
          </button>
        </div>

        {/* Share prompt */}
        <p className="text-xs text-gray-400 mt-5">
          Know someone who'd love this? Share Adhyafy with them 💝
        </p>
      </div>
    </div>
  )
}
