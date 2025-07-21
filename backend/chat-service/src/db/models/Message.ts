import mongoose from 'mongoose'

const messageSchema = new mongoose.Schema({
  from: { type: Number, required: true },
  to: { type: Number, required: true },
  text: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  read: { type: Boolean, default: false },
})

export const Message = mongoose.model('Message', messageSchema)
