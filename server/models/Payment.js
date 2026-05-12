import mongoose from 'mongoose'

const paymentSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'SongOrder', required: true },
    provider: { type: String, enum: ['mock', 'stripe', 'razorpay'], default: 'mock' },
    providerPaymentId: { type: String },
    providerOrderId: { type: String },
    amount: { type: Number, required: true },
    currency: { type: String, default: 'USD' },
    plan: { type: String, required: true },
    status: { type: String, enum: ['created', 'authorized', 'paid', 'failed', 'refunded'], default: 'created' },
    paymentMethod: {
      brand: { type: String },
      last4: { type: String },
      expMonth: { type: String },
      expYear: { type: String },
      cardholderName: { type: String },
    },
    receiptUrl: { type: String },
  },
  { timestamps: true }
)

export default mongoose.model('Payment', paymentSchema)
