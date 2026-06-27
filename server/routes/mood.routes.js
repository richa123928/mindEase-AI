import express from 'express';
import { logMood, getMoods, deleteMood } from '../controllers/mood.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();
router.use(protect);
router.post('/', logMood);
router.get('/', getMoods);
router.delete('/:id', deleteMood);

export default router;