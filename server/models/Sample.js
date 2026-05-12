import mongoose from 'mongoose'

const sampleSchema = new mongoose.Schema(
  {
    occasion: { type: String, required: true },
    title: { type: String, required: true },
    style: { type: String, required: true },
    duration: { type: String, required: true },
    description: { type: String },
    audioUrl: { type: String, required: true },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
)

export default mongoose.model('Sample', sampleSchema)
