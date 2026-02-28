import Question from '../models/Question.js';

export const getQuestions = async (req, res) => {
  const { specialization, level } = req.query;

  const query = {};
  if (specialization) query.specialization = specialization;
  if (level) query.level = level;

  const questions = await Question.find(query).limit(10);
  res.json(questions);
};
