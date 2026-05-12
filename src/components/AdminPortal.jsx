import { useEffect, useState } from 'react'
import { clearAuthToken, getAdminNotifications, getAdminOrders, login, updateAdminOrderStatus, uploadAdminSong } from '../lib/api'

const STATUS_OPTIONS = [
  { id: 'form_submitted', label: 'Form Submitted' },
  { id: 'writing_song', label: 'Writing Song' },
  { id: 'initial_draft', label: 'Song Preview' },
  { id: 'final_draft', label: 'Final Song' },
  { id: 'delivered', label: 'Order Delivered' },
]

export default function AdminPortal() {
  const [isAuthed, setIsAuthed] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [notifications, setNotifications] = useState([])
  const [orders, setOrders] = useState([])
  const [uploadOrderId, setUploadOrderId] = useState('')
  const [title, setTitle] = useState('')
  const [lyrics, setLyrics] = useState('')
  const [audio, setAudio] = useState(null)
  const [uploadStatus, setUploadStatus] = useState('approved')
  const [message, setMessage] = useState('')

  const load = async () => {
    const [notificationData, orderData] = await Promise.all([
      getAdminNotifications(),
      getAdminOrders(),
    ])
    setNotifications(notificationData.notifications)
    setOrders(orderData.orders)
  }

  useEffect(() => {
    clearAuthToken()
  }, [])

  const handleLogin = async (event) => {
    event.preventDefault()
    try {
      setMessage('')
      const result = await login(email, password)
      if (result.user.role !== 'admin') {
        clearAuthToken()
        setMessage('Admin access required.')
        return
      }

      setIsAuthed(true)
      await load()
    } catch (error) {
      setMessage(error.message || 'Could not log in.')
    }
  }

  const handleStatus = async (orderId, status) => {
    await updateAdminOrderStatus(orderId, status)
    setMessage(status === 'delivered' ? 'Order delivered.' : 'Order status updated.')
    await load()
  }

  const handleUpload = async (event) => {
    event.preventDefault()
    if (!uploadOrderId || !title || !audio) {
      setMessage('Choose an order, title, and audio file.')
      return
    }

    await uploadAdminSong({ orderId: uploadOrderId, title, lyrics, audio, status: uploadStatus })
    setMessage(uploadStatus === 'delivered' ? 'Final song uploaded and order delivered.' : 'Song preview uploaded and customer tracker updated.')
    setTitle('')
    setLyrics('')
    setAudio(null)
    await load()
  }

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {!isAuthed ? (
          <div className="min-h-[80vh] flex items-center justify-center">
            <form onSubmit={handleLogin} className="bg-white rounded-2xl border border-gray-200 shadow-xl p-8 w-full max-w-md">
              <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Admin Login</h1>
              <p className="text-gray-500 text-sm mb-6">Enter admin credentials to manage orders.</p>
              {message && <div className="mb-4 bg-pink-50 border border-pink-200 text-pink-700 rounded-2xl p-3 text-sm">{message}</div>}
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">Username / Email</label>
              <input
                value={email}
                onChange={event => setEmail(event.target.value)}
                className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 text-sm text-gray-800 mb-4"
                placeholder="admin@adhyafy.local"
              />
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={event => setPassword(event.target.value)}
                className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 text-sm text-gray-800 mb-6"
                placeholder="Password"
              />
              <button className="w-full btn-gradient rounded-full py-3 text-sm font-bold shadow-lg shadow-pink-200/40">
                Log In
              </button>
              <a href="#" className="block text-center text-sm text-gray-500 mt-5">Back to Site</a>
            </form>
          </div>
        ) : (
          <>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">Admin Portal</h1>
            <p className="text-gray-500 text-sm">Notifications, orders, previews, final songs, and delivery.</p>
          </div>
          <a href="#" className="rounded-full bg-gray-900 text-white px-5 py-2.5 text-sm font-bold">Back to Site</a>
        </div>

        {message && <div className="mb-6 bg-pink-50 border border-pink-200 text-pink-700 rounded-2xl p-4 text-sm">{message}</div>}

        <section className="bg-white rounded-2xl border border-gray-200 p-5 mb-6">
          <h2 className="font-bold text-gray-900 mb-4">Notifications</h2>
          <div className="space-y-3">
            {notifications.map(notification => (
              <div key={notification._id} className="border border-gray-100 rounded-xl p-3">
                <div className="font-bold text-sm text-gray-900">{notification.title}</div>
                <div className="text-sm text-gray-500">{notification.message}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-gray-200 p-5 mb-6">
          <h2 className="font-bold text-gray-900 mb-4">Upload Song Audio</h2>
          <form onSubmit={handleUpload} className="grid md:grid-cols-4 gap-3">
            <select value={uploadOrderId} onChange={e => setUploadOrderId(e.target.value)} className="border rounded-xl px-3 py-2 text-sm">
              <option value="">Select order</option>
              {orders.map(order => (
                <option key={order._id} value={order._id}>{order.orderNumber} - {order.recipientName}</option>
              ))}
            </select>
            <input value={title} onChange={e => setTitle(e.target.value)} className="border rounded-xl px-3 py-2 text-sm" placeholder="Song title" />
            <input type="file" accept="audio/*" onChange={e => setAudio(e.target.files?.[0])} className="border rounded-xl px-3 py-2 text-sm" />
            <select value={uploadStatus} onChange={e => setUploadStatus(e.target.value)} className="border rounded-xl px-3 py-2 text-sm">
              <option value="approved">Song preview</option>
              <option value="delivered">Final version</option>
            </select>
            <button className="rounded-xl bg-gray-900 text-white px-4 py-2 text-sm font-bold">Upload Song</button>
            <textarea value={lyrics} onChange={e => setLyrics(e.target.value)} className="md:col-span-4 border rounded-xl px-3 py-2 text-sm" placeholder="Lyrics or notes" />
          </form>
        </section>

        <section className="bg-white rounded-2xl border border-gray-200 p-5">
          <h2 className="font-bold text-gray-900 mb-4">Orders</h2>
          <div className="space-y-4">
            {orders.map(order => (
              <div key={order._id} className="border border-gray-100 rounded-xl p-4">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div>
                    <div className="font-bold text-gray-900">{order.orderNumber}</div>
                    <div className="text-sm text-gray-500">For {order.recipientName} from {order.senderName}</div>
                    {order.senderEmail && <div className="text-sm text-gray-500">{order.senderEmail}</div>}
                    <div className="text-sm text-gray-500">{order.occasion} / {order.musicStyle} / {order.mood}</div>
                    <div className="text-sm text-gray-500">
                      Payment: {order.paymentId?.paymentMethod
                        ? `${order.paymentId.status} - ${order.paymentId.paymentMethod.brand} ending ${order.paymentId.paymentMethod.last4}`
                        : order.paymentId?.status || 'not saved'}
                    </div>
                    {order.revisionComments?.length > 0 && (
                      <div className="mt-2 text-sm text-orange-700 bg-orange-50 rounded-xl p-3">
                        Latest revision: {order.revisionComments.at(-1).comment}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {STATUS_OPTIONS.map(status => (
                      <button
                        key={status.id}
                        onClick={() => handleStatus(order._id, status.id)}
                        className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                          order.status === status.id ? 'btn-gradient' : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {status.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
          </>
        )}
      </div>
    </main>
  )
}
