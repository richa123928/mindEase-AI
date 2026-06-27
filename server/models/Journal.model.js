import mongoose from 'mongoose';

const journalSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: [true, 'Title is required'],
    maxlength: 200,
  },
  content: {
    type: String,
    required: [true, 'Content is required'],
  },
  sentiment: {
    score: { type: Number, default: 0 },
    label: { type: String, default: 'neutral' },
  },
  emotions: [String],
  themes: [String],
  aiReflection: String,
  mood: String,
  isPrivate: {
    type: Boolean,
    default: true,
  },
}, { timestamps: true });

export default mongoose.model('Journal', journalSchema);