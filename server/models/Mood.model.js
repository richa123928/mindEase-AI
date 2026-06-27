import mongoose from 'mongoose';

const moodSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  mood: {
    type: String,
    enum: ['happy', 'sad', 'angry', 'anxious', 'stressed', 'lonely', 'excited', 'motivated', 'calm'],
    required: true,
  },
  intensity: {
    type: Number,
    min: 1,
    max: 10,
    default: 5,
  },
  note: {
    type: String,
    maxlength: 500,
  },
  activities: [String],
  date: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });

export default mongoose.model('Mood', moodSchema);