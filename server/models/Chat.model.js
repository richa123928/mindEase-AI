import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  role: {
    type: String,
    enum: ['user', 'assistant'],
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
  emotion: String,
  sentiment: {
    score: Number,
    label: String,
  },
});

const chatSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    default: 'New Session',
  },
  messages: [messageSchema],
  summary: String,
  personality: {
    type: String,
    enum: ['therapist', 'friend', 'coach', 'mentor'],
    default: 'therapist',
  },
  emotionTrend: String,
  isActive: {
    type: Boolean,
    default: true,
  },
}, { timestamps: true });

export default mongoose.model('Chat', chatSchema);