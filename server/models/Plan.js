import mongoose from 'mongoose'

const planSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    currency: { type: String, default: 'USD' },
    deliveryHours: { type: Number, required: true },
    revisions: { type: Number, required: true },
    features: [{ type: String }],
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
)

export default mongoose.model('Plan', planSchema)
