import express from 'express';
import { getDailyCoach } from '../controllers/coach.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();
router.get('/daily', protect, getDailyCoach);

export default router;