import pool from '../config/db.js';

export const getPayments = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM payments WHERE tontine_id = ? ORDER BY date_paiement DESC', [req.params.tontineId]);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createPayment = async (req, res) => {
  const { member_id, montant, periode_nom } = req.body;
  const tontineId = req.params.tontineId;
  try {
    const [result] = await pool.query(
      'INSERT INTO payments (member_id, tontine_id, montant, periode_nom) VALUES (?, ?, ?, ?)',
      [member_id, tontineId, montant, periode_nom]
    );
    res.status(201).json({ id: result.insertId, member_id, tontine_id: tontineId, montant, periode_nom });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
