import express from 'express';
import { createJournal, getJournals, getJournalById, updateJournal, deleteJournal } from '../controllers/journal.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();
router.use(protect);
router.post('/', createJournal);
router.get('/', getJournals);
router.get('/:id', getJournalById);
router.put('/:id', updateJournal);
router.delete('/:id', deleteJournal);

export default router;