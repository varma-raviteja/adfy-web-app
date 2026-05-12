export const API_BASE_URL = import.meta.env.VITE_API_URL
  || (import.meta.env.DEV ? 'http://localhost:4000/api' : '/api')
const TOKEN_KEY = 'adhyafy_token'

async function request(path, options = {}) {
  const token = localStorage.getItem(TOKEN_KEY)
  const headers = {
    ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  }

  const response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers })
  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    const error = new Error(data.message || `API request failed: ${response.status}`)
    error.status = response.status
    throw error
  }

  return data
}

export async function login(email, password) {
  const data = await request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })

  localStorage.setItem(TOKEN_KEY, data.token)
  return data
}

export async function ensureDemoUser() {
  const token = localStorage.getItem(TOKEN_KEY)
  if (token) return token

  const data = await login('user@adhyafy.local', 'password123')
  return data.token
}

export async function ensureDemoAdmin() {
  const data = await login('admin@adhyafy.local', 'password123')
  return data.token
}

export function clearAuthToken() {
  localStorage.removeItem(TOKEN_KEY)
}

export async function createSongOrder(order) {
  await ensureDemoUser()
  try {
    return await request('/orders', {
      method: 'POST',
      body: JSON.stringify(order),
    })
  } catch (error) {
    if (error.status !== 401) {
      throw error
    }

    localStorage.removeItem(TOKEN_KEY)
    await ensureDemoUser()
    return request('/orders', {
      method: 'POST',
      body: JSON.stringify(order),
    })
  }
}

export async function createMockPayment(orderId, card) {
  return request('/payments/create-checkout-session', {
    method: 'POST',
    body: JSON.stringify({ orderId, card }),
  })
}

export async function trackOrder(orderNumber) {
  return request(`/orders/track/${encodeURIComponent(orderNumber.trim())}`)
}

export async function addTrackingComment(orderNumber, comment) {
  return request(`/orders/track/${encodeURIComponent(orderNumber.trim())}/revision`, {
    method: 'POST',
    body: JSON.stringify({ comment }),
  })
}

export async function confirmPayment(paymentId) {
  return request(`/payments/mock-success/${paymentId}`)
}

export async function requestRevision(orderId, comment) {
  return request(`/orders/${orderId}/revision`, {
    method: 'POST',
    body: JSON.stringify({ comment }),
  })
}

export async function getAdminNotifications() {
  return request('/admin/notifications')
}

export async function getAdminOrders() {
  return request('/admin/orders')
}

export async function updateAdminOrderStatus(orderId, status) {
  return request(`/admin/orders/${orderId}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  })
}

export async function uploadAdminSong({ orderId, title, lyrics, audio, status }) {
  const form = new FormData()
  form.append('orderId', orderId)
  form.append('title', title)
  form.append('lyrics', lyrics || '')
  form.append('status', status || 'approved')
  form.append('audio', audio)

  return request('/admin/songs/upload', {
    method: 'POST',
    body: form,
  })
}
