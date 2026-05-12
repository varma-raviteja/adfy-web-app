import mongoose from 'mongoose'

export async function connectDB(uri = process.env.MONGODB_URI) {
  if (!uri) {
    throw new Error('MONGODB_URI is required')
  }

  if (uri.includes('<username>') || uri.includes('<password>')) {
    throw new Error('Replace <username> and <password> in MONGODB_URI with your Atlas database user credentials')
  }

  mongoose.set('strictQuery', true)
  await mongoose.connect(uri)
  console.log(`MongoDB connected: ${mongoose.connection.name}`)
}
