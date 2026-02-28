import mongoose from 'mongoose';

const interviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    specialization: { type: String, required: true },
    experienceLevel: { type: String, required: true },
    questionIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Question' }],
    status: {
      type: String,
      enum: ['in_progress', 'completed'],
      default: 'in_progress'
    },
    currentQuestionIndex: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model('Interview', interviewSchema);
