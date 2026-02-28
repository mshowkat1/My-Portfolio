import User from '../models/User.js';

export const updateSetup = async (req, res) => {
  const { specialization, experienceLevel, companyType, country } = req.body;

  const user = await User.findByIdAndUpdate(
    req.user._id,
    { specialization, experienceLevel, companyType, country },
    { new: true }
  ).select('-password');

  res.json(user);
};
