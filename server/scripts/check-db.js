import dotenv from 'dotenv'
import mongoose from 'mongoose'
import { connectDB } from '../config/db.js'

dotenv.config()

try {
  await connectDB(process.env.MONGODB_URI)
  const result = await mongoose.connection.db.admin().ping()
  console.log(`MongoDB ping ok: ${JSON.stringify(result)}`)
} finally {
  await mongoose.disconnect()
}
