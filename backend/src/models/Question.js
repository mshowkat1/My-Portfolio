import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema(
  {
    specialization: {
      type: String,
      enum: ['Frontend', 'Backend', 'Marketing', 'HR', 'Accountant', 'Behavioral'],
      required: true
    },
    level: {
      type: String,
      enum: ['Fresh', '1-3 years', '3+ years'],
      default: 'Fresh'
    },
    text: { type: String, required: true },
    keywords: [{ type: String }]
  },
  { timestamps: true }
);

export default mongoose.model('Question', questionSchema);
