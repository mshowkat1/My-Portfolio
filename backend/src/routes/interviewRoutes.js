import express from 'express';
import { getReport, startInterview, submitAnswer } from '../controllers/interviewController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/start', protect, startInterview);
router.post('/answer', protect, submitAnswer);
router.get('/report/:id', protect, getReport);

export default router;
