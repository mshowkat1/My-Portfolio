import express from 'express';
import { updateSetup } from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.put('/setup', protect, updateSetup);

export default router;
