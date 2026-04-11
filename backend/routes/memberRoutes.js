import express from 'express';
import { deleteMember } from '../controllers/memberController.js';

const router = express.Router();

// routes
router.delete('/:id', deleteMember);

export default router;