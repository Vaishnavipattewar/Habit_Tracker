import mongoose from 'mongoose';

const habitHistorySchema = new mongoose.Schema(
  {
    date: { type: Date, required: true },
    pointsEarned: { type: Number, default: 0 },
  },
  { _id: false }
);

const habitSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    description: { type: String },
    frequency: { type: String, enum: ['daily', 'weekly', 'custom'], default: 'daily' },
    currentStreak: { type: Number, default: 0 },
    longestStreak: { type: Number, default: 0 },
    lastCompletedAt: { type: Date },
    pointsPerCompletion: { type: Number, default: 10 },
    totalPoints: { type: Number, default: 0 },
    history: [habitHistorySchema],
  },
  { timestamps: true }
);

const Habit = mongoose.model('Habit', habitSchema);
export default Habit;
