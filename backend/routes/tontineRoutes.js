import express from 'express';
import { getTontines, createTontine, getTurns, createTurn, getSummary } from '../controllers/tontineController.js';
import { getMembers, createMember } from '../controllers/memberController.js';
import { getPayments, createPayment } from '../controllers/paymentController.js';

const router = express.Router();

router.get('/', getTontines);
router.post('/', createTontine);

// Membres de la tontine
router.get('/:tontineId/members', getMembers);
router.post('/:tontineId/members', createMember);

// Paiements de la tontine
router.get('/:tontineId/payments', getPayments);
router.post('/:tontineId/payments', createPayment);

// Tours et Résumé
router.get('/:tontineId/turns', getTurns);
router.post('/:tontineId/turns', createTurn);
router.get('/:tontineId/summary', getSummary);

export default router;
