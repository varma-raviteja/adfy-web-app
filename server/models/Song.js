import mongoose from 'mongoose'

const songSchema = new mongoose.Schema(
  {
    orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'SongOrder', required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    audioUrl: { type: String, required: true },
    audioKey: { type: String },
    audioBucket: { type: String },
    wavUrl: { type: String },
    coverArtUrl: { type: String },
    videoUrl: { type: String },
    durationSeconds: { type: Number },
    lyrics: { type: String },
    version: { type: Number, default: 1 },
    uploadedByAdminId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: ['draft', 'approved', 'delivered'], default: 'approved' },
  },
  { timestamps: true }
)

export default mongoose.model('Song', songSchema)
