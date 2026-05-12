import { useState } from 'react'
import { API_BASE_URL, addTrackingComment, confirmPayment, trackOrder } from '../lib/api'

const API_ORIGIN = API_BASE_URL.startsWith('http')
  ? API_BASE_URL.replace(/\/api\/?$/, '')
  : window.location.origin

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

const STATUS_LABELS = {
  form_submitted: 'Form Submitted',
  payment_authorized: 'Writing Song',
  writing_song: 'Writing Song',
  revision_requested: 'Writing Song',
  initial_draft: 'Song Preview',
  ready: 'Song Preview',
  final_draft: 'Final Song',
  delivered: 'Order Delivered',
}

export default function OrderLookup() {
  const [orderNumber, setOrderNumber] = useState('')
  const [order, setOrder] = useState(null)
  const [comment, setComment] = useState('')
  const [showRedo, setShowRedo] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const activeStep = STEP_INDEX[order?.status] ?? 0
  const songUrl = order?.songId?.audioUrl?.startsWith('http')
    ? order.songId.audioUrl
    : order?.songId?.signedAudioUrl
      ? order.songId.signedAudioUrl
    : order?.songId?.audioUrl
      ? `${API_ORIGIN}${order.songId.audioUrl}`
      : ''
  const audioLabel = order?.status === 'delivered'
    ? 'Final Song Audio'
    : order?.status === 'final_draft'
      ? 'Song Preview - Final Song Pending'
      : 'Song Preview Audio'

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!orderNumber.trim()) return

    try {
      setIsLoading(true)
      setError('')
      setMessage('')
      const result = await trackOrder(orderNumber)
      setOrder(result.order)
    } catch (err) {
      setOrder(null)
      setError(err.message || 'Could not find that order.')
    } finally {
      setIsLoading(false)
    }
  }

  const refreshOrder = async () => {
    const result = await trackOrder(order.orderNumber)
    setOrder(result.order)
  }

  const handleComment = async () => {
    try {
      setIsLoading(true)
      setError('')
      setMessage('')
      const result = await addTrackingComment(order.orderNumber, comment)
      setOrder(result.order)
      setComment('')
      setShowRedo(false)
      setMessage('Comments sent. Your order moved back to Writing Song.')
    } catch (err) {
      setError(err.message || 'Could not send comments.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleConfirmPayment = async () => {
    try {
      setIsLoading(true)
      setError('')
      setMessage('')
      await confirmPayment(order.paymentId._id)
      await refreshOrder()
      setMessage('Payment confirmed. The team has been notified to prepare your final song.')
    } catch (err) {
      setError(err.message || 'Could not confirm payment.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="orders" className="py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-white border border-pink-200 rounded-full px-4 py-2 mb-6">
            <span className="text-pink-500">📦</span>
            <span className="text-sm font-semibold text-pink-600">Track Your Order</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Check Your <span className="gradient-text">Song Status</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            Enter your unique order ID to see where your song is in the process.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-gray-100 shadow-lg p-5 md:p-6 flex flex-col sm:flex-row gap-3">
          <input
            value={orderNumber}
            onChange={event => setOrderNumber(event.target.value)}
            className="flex-1 border-2 border-gray-200 rounded-full px-5 py-3 text-sm text-gray-800"
            placeholder="e.g. ADH-MOCK-001"
          />
          <button
            disabled={isLoading}
            className="btn-gradient rounded-full px-8 py-3 text-sm font-bold shadow-lg shadow-pink-200/40"
          >
            {isLoading ? 'Checking...' : 'Track Order'}
          </button>
        </form>

        {error && <p className="text-red-500 text-sm mt-4 text-center">{error}</p>}

        {order && (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-6 md:p-8 mt-8">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
              <div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Order ID</div>
                <h3 className="text-2xl font-extrabold text-gray-900">{order.orderNumber}</h3>
                <p className="text-gray-500 text-sm">For {order.recipientName} from {order.senderName}</p>
                {order.senderEmail && <p className="text-gray-500 text-sm">{order.senderEmail}</p>}
              </div>
              <div className="rounded-full bg-pink-50 text-pink-600 px-4 py-2 text-sm font-bold">
                {STATUS_LABELS[order.status] || order.status?.replaceAll('_', ' ')}
              </div>
            </div>

            <div className="grid grid-cols-5 gap-2 mb-8">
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

            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              {[
                { label: 'Occasion', value: order.occasion },
                { label: 'Style', value: order.musicStyle },
                { label: 'Mood', value: order.mood },
                { label: 'Requested Date', value: order.deliveryDate },
                { label: 'Payment', value: order.paymentId?.status || 'Not saved yet' },
                { label: 'Song', value: order.songId?.title || 'Not uploaded yet' },
              ].map(item => (
                <div key={item.label} className="bg-gray-50 rounded-2xl p-4">
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">{item.label}</div>
                  <div className="font-semibold text-gray-800">{item.value || '-'}</div>
                </div>
              ))}
            </div>

            {songUrl && (
              <div className="bg-gray-50 rounded-2xl p-4 mt-6 text-left">
                <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">{audioLabel}</div>
                <div className="font-bold text-gray-900 mb-3">{order.songId.title}</div>
                {order.status === 'final_draft' && (
                  <p className="text-sm text-gray-500 mb-3">
                    This audio is your approved song preview. The next version will be uploaded here as your final song.
                  </p>
                )}
                {order.status === 'delivered' && (
                  <p className="text-sm text-gray-500 mb-3">
                    This is your final delivered song.
                  </p>
                )}
                <audio controls className="w-full" src={songUrl}>
                  <a href={songUrl}>Open audio</a>
                </audio>
              </div>
            )}

            {['initial_draft', 'ready'].includes(order.status) && (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-4 mt-6 text-left">
                <div className="text-xs font-bold text-green-700 uppercase tracking-wider mb-2">Approve Song Preview</div>
                <p className="text-sm text-gray-600 mb-4">
                  Like the preview? Confirm payment and our team will prepare your final song.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={handleConfirmPayment}
                    disabled={isLoading || !order.paymentId}
                    className="flex-1 btn-gradient rounded-full px-6 py-3.5 text-sm font-bold shadow-lg shadow-pink-200/40"
                  >
                    Confirm Payment
                  </button>
                  <button
                    onClick={() => setShowRedo(prev => !prev)}
                    disabled={isLoading}
                    className="rounded-full bg-white border-2 border-orange-200 text-orange-700 px-5 py-3 text-sm font-bold"
                  >
                    Redo
                  </button>
                </div>
                {!order.paymentId && (
                  <p className="text-xs text-orange-700 mt-3">Payment option must be saved from your order confirmation before approval.</p>
                )}
                {showRedo && (
                  <div className="mt-4">
                    <textarea
                      value={comment}
                      onChange={event => setComment(event.target.value)}
                      rows={3}
                      className="w-full border-2 border-orange-200 rounded-2xl px-4 py-3 text-sm text-gray-800 bg-white"
                      placeholder="Tell us what you want changed in the song..."
                    />
                    <button
                      onClick={handleComment}
                      disabled={isLoading}
                      className="mt-3 rounded-full bg-gray-900 text-white px-5 py-2.5 text-sm font-bold"
                    >
                      Send Comments
                    </button>
                  </div>
                )}
              </div>
            )}

            {order.status === 'final_draft' && (
              <div className="bg-pink-50 border border-pink-200 rounded-2xl p-4 mt-6 text-left">
                <div className="text-xs font-bold text-pink-600 uppercase tracking-wider mb-2">Final Song In Progress</div>
                <p className="text-sm text-gray-600">
                  Payment is confirmed. The song above is your approved preview. The next version will be uploaded as your final song output.
                </p>
              </div>
            )}

            {message && <p className="text-pink-600 text-sm mt-4 text-center">{message}</p>}
          </div>
        )}
      </div>
    </section>
  )
}
