import bcrypt from 'bcryptjs'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import { connectDB } from '../config/db.js'
import Notification from '../models/Notification.js'
import Payment from '../models/Payment.js'
import Plan from '../models/Plan.js'
import Sample from '../models/Sample.js'
import Song from '../models/Song.js'
import SongOrder from '../models/SongOrder.js'
import User from '../models/User.js'

dotenv.config()

await connectDB(process.env.MONGODB_URI)

await Promise.all([
  User.deleteMany({}),
  Plan.deleteMany({}),
  Sample.deleteMany({}),
  SongOrder.deleteMany({}),
  Payment.deleteMany({}),
  Song.deleteMany({}),
  Notification.deleteMany({}),
])

const passwordHash = await bcrypt.hash('password123', 10)

const [admin, user] = await User.create([
  {
    name: 'Admin User',
    email: 'admin@adhyafy.local',
    passwordHash,
    phone: '+1 555 0100',
    role: 'admin',
  },
  {
    name: 'Ravi Customer',
    email: 'user@adhyafy.local',
    passwordHash,
    phone: '+1 555 0101',
    role: 'user',
  },
])

await Plan.create([
  {
    id: 'basic',
    name: 'Basic',
    price: 29,
    deliveryHours: 48,
    revisions: 1,
    features: ['1 custom AI-generated song', 'Up to 2 minutes long', 'MP3 download', 'Choose music style'],
  },
  {
    id: 'standard',
    name: 'Standard',
    price: 59,
    deliveryHours: 24,
    revisions: 3,
    features: ['1 custom AI-generated song', 'Up to 3.5 minutes long', 'MP3 download', 'WAV audio'],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 99,
    deliveryHours: 12,
    revisions: 999,
    features: ['1 custom AI-generated song', 'Up to 5 minutes long', 'Cover art', 'Video slideshow'],
  },
])

await Sample.create([
  {
    occasion: 'Birthday',
    title: 'Happy Birthday to You, Priya!',
    style: 'Pop',
    duration: '2:34',
    description: 'Upbeat and joyful, made for a birthday surprise.',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  },
  {
    occasion: 'Anniversary',
    title: 'Ten Years of Us',
    style: 'Acoustic',
    duration: '3:10',
    description: 'Soft and romantic, capturing a decade of love.',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  },
])

const order = await SongOrder.create({
  userId: user._id,
  orderNumber: 'ADH-MOCK-001',
  recipientName: 'Priya',
  senderName: 'Ravi',
  senderEmail: 'ravi@example.com',
  occasion: 'birthday',
  relationship: 'Best friend',
  story: 'Priya makes every room brighter and this song should feel joyful, personal, and full of shared memories.',
  favoriteMemory: 'A long beach walk after graduation.',
  traits: 'Funny, caring, adventurous',
  musicStyle: 'pop',
  mood: 'happy',
  language: 'English',
  plan: 'standard',
  deliveryDate: '2026-05-12',
  status: 'initial_draft',
})

const payment = await Payment.create({
  userId: user._id,
  orderId: order._id,
  provider: 'mock',
  providerPaymentId: 'mock_pay_seed_001',
  providerOrderId: 'mock_order_seed_001',
  amount: 59,
  currency: 'USD',
  plan: 'standard',
  status: 'paid',
  receiptUrl: 'http://localhost:4000/mock-receipts/mock_pay_seed_001',
})

const song = await Song.create({
  orderId: order._id,
  userId: user._id,
  title: 'Happy Birthday to You, Priya!',
  audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  durationSeconds: 154,
  lyrics: 'Mock lyrics for local development.',
  uploadedByAdminId: admin._id,
  status: 'approved',
})

order.paymentId = payment._id
order.songId = song._id
order.status = 'initial_draft'
await order.save()

await Notification.create({
  type: 'order_received',
  title: 'New song order received',
  message: `${order.senderName} ordered a ${order.plan} song for ${order.recipientName}.`,
  orderId: order._id,
})

console.log('Seed complete')
console.log('Admin login: admin@adhyafy.local / password123')
console.log('User login:  user@adhyafy.local / password123')

await mongoose.disconnect()
