import express from 'express';
import { deleteMember } from '../controllers/memberController.js';

const router = express.Router();

// Direct member routes
router.delete('/:id', deleteMember);

export default router;
