import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema(
  {
    interview: { type: mongoose.Schema.Types.ObjectId, ref: 'Interview', required: true, unique: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    technicalScore: { type: Number, required: true },
    communicationScore: { type: Number, required: true },
    overallScore: { type: Number, required: true },
    feedback: { type: String, required: true }
  },
  { timestamps: true }
);

export default mongoose.model('Report', reportSchema);
