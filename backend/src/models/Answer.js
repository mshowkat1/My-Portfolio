import mongoose from 'mongoose';

const answerSchema = new mongoose.Schema(
  {
    interview: { type: mongoose.Schema.Types.ObjectId, ref: 'Interview', required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    question: { type: mongoose.Schema.Types.ObjectId, ref: 'Question', required: true },
    text: { type: String, required: true },
    technicalScore: { type: Number, required: true },
    communicationScore: { type: Number, required: true },
    overallScore: { type: Number, required: true }
  },
  { timestamps: true }
);

export default mongoose.model('Answer', answerSchema);
