import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    specialization: {
      type: String,
      enum: ['Frontend', 'Backend', 'Marketing', 'HR', 'Accountant']
    },
    experienceLevel: {
      type: String,
      enum: ['Fresh', '1-3 years', '3+ years']
    },
    companyType: {
      type: String,
      enum: ['Startup', 'Corporate', 'Remote']
    },
    country: { type: String }
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);
