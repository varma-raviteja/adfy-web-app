import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import { connectDB } from './config/db.js'
import adminRoutes from './routes/admin.routes.js'
import authRoutes from './routes/auth.routes.js'
import orderRoutes from './routes/order.routes.js'
import paymentRoutes from './routes/payment.routes.js'
import planRoutes from './routes/plan.routes.js'
import sampleRoutes from './routes/sample.routes.js'
import songRoutes from './routes/song.routes.js'
import userRoutes from './routes/user.routes.js'

dotenv.config()

const app = express()
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const port = process.env.PORT || 4000
const allowedOrigins = new Set((process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map(origin => origin.trim())
  .filter(Boolean))

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.has(origin) || /^http:\/\/localhost:\d+$/.test(origin)) {
      callback(null, true)
      return
    }

    callback(new Error(`CORS blocked origin: ${origin}`))
  },
}))
app.use(express.json({ limit: '1mb' }))
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    service: 'adhyafy-api',
    mongo: process.env.MONGODB_URI?.startsWith('mongodb+srv://') ? 'atlas' : 'local',
  })
})

app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/plans', planRoutes)
app.use('/api/samples', sampleRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/payments', paymentRoutes)
app.use('/api/songs', songRoutes)
app.use('/api/admin', adminRoutes)

app.use((err, req, res, _next) => {
  void _next
  console.error(err)
  res.status(err.status || 500).json({ message: err.message || 'Server error' })
})

await connectDB(process.env.MONGODB_URI)

app.listen(port, () => {
  console.log(`Adhyafy API running on http://localhost:${port}`)
})
