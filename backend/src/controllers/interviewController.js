import Answer from '../models/Answer.js';
import Interview from '../models/Interview.js';
import Question from '../models/Question.js';
import Report from '../models/Report.js';
import { feedbackForScore, scoreAnswer } from '../services/scoringService.js';

export const startInterview = async (req, res) => {
  const user = req.user;

  if (!user.specialization || !user.experienceLevel) {
    return res.status(400).json({ message: 'Please complete setup first.' });
  }

  const primaryQuestions = await Question.find({
    specialization: user.specialization,
    level: user.experienceLevel
  }).limit(7);

  const behavioralQuestions = await Question.find({ specialization: 'Behavioral' }).limit(3);
  const selected = [...primaryQuestions, ...behavioralQuestions].slice(0, 10);

  if (!selected.length) return res.status(404).json({ message: 'No questions available.' });

  const interview = await Interview.create({
    user: user._id,
    specialization: user.specialization,
    experienceLevel: user.experienceLevel,
    questionIds: selected.map((q) => q._id)
  });

  res.status(201).json({
    interviewId: interview._id,
    totalQuestions: selected.length,
    currentQuestion: selected[0]
  });
};

export const submitAnswer = async (req, res) => {
  const { interviewId, questionId, answerText } = req.body;

  const interview = await Interview.findById(interviewId);
  if (!interview) return res.status(404).json({ message: 'Interview not found' });

  const question = await Question.findById(questionId);
  if (!question) return res.status(404).json({ message: 'Question not found' });

  const scores = scoreAnswer({ answerText, keywords: question.keywords });

  await Answer.create({
    interview: interview._id,
    user: req.user._id,
    question: question._id,
    text: answerText,
    technicalScore: scores.technicalScore,
    communicationScore: scores.communicationScore,
    overallScore: scores.overallScore
  });

  interview.currentQuestionIndex += 1;
  const isFinished = interview.currentQuestionIndex >= interview.questionIds.length;

  if (isFinished) {
    interview.status = 'completed';
    await interview.save();

    const answers = await Answer.find({ interview: interview._id });
    const technicalScore = Math.round(answers.reduce((sum, a) => sum + a.technicalScore, 0) / answers.length);
    const communicationScore = Math.round(answers.reduce((sum, a) => sum + a.communicationScore, 0) / answers.length);
    const overallScore = Math.round((technicalScore + communicationScore) / 2);

    const report = await Report.create({
      interview: interview._id,
      user: req.user._id,
      technicalScore,
      communicationScore,
      overallScore,
      feedback: feedbackForScore(overallScore)
    });

    return res.json({ completed: true, reportId: report._id });
  }

  await interview.save();
  const nextQuestionId = interview.questionIds[interview.currentQuestionIndex];
  const nextQuestion = await Question.findById(nextQuestionId);

  res.json({
    completed: false,
    nextQuestion,
    currentIndex: interview.currentQuestionIndex,
    totalQuestions: interview.questionIds.length
  });
};

export const getReport = async (req, res) => {
  const report = await Report.findById(req.params.id).populate('interview');
  if (!report) return res.status(404).json({ message: 'Report not found' });

  res.json(report);
};
