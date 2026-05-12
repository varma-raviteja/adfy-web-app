import mongoose from 'mongoose'

const songOrderSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    orderNumber: { type: String, required: true, unique: true },
    recipientName: { type: String, required: true, trim: true },
    senderName: { type: String, required: true, trim: true },
    senderEmail: { type: String, required: true, lowercase: true, trim: true },
    occasion: { type: String, trim: true },
    relationship: { type: String, required: true, trim: true },
    story: { type: String, required: true },
    favoriteMemory: { type: String },
    traits: { type: String },
    musicStyle: { type: String, required: true },
    mood: { type: String, required: true },
    language: { type: String, default: 'English' },
    plan: { type: String, enum: ['basic', 'standard', 'premium'], default: 'standard' },
    deliveryDate: { type: String },
    status: {
      type: String,
      enum: [
        'form_submitted',
        'payment_authorized',
        'writing_song',
        'initial_draft',
        'final_draft',
        'delivered',
        'revision_requested',
        'cancelled',
        'draft',
        'pending_payment',
        'paid',
        'in_progress',
        'ready',
      ],
      default: 'form_submitted',
    },
    revisionComments: [
      {
        comment: { type: String, required: true },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    paymentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Payment' },
    songId: { type: mongoose.Schema.Types.ObjectId, ref: 'Song' },
  },
  { timestamps: true }
)

export default mongoose.model('SongOrder', songOrderSchema)
