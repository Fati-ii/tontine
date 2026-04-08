import pool from '../config/db.js';

export const getTontines = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM tontines ORDER BY date_creation DESC');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createTontine = async (req, res) => {
  const { nom, description, montant_cotisation, frequence } = req.body;
  try {
    const [result] = await pool.query(
      'INSERT INTO tontines (nom, description, montant_cotisation, frequence) VALUES (?, ?, ?, ?)',
      [nom, description, montant_cotisation, frequence || 'mensuelle']
    );
    res.status(201).json({ id: result.insertId, nom, montant_cotisation, frequence });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getTurns = async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT t.*, m.prenom, m.nom FROM turns t JOIN members m ON t.member_id = m.id WHERE t.tontine_id = ? ORDER BY t.ordre_passage ASC',
      [req.params.tontineId]
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createTurn = async (req, res) => {
  const { member_id, ordre_passage, mois_reception } = req.body;
  const tontineId = req.params.tontineId;
  try {
    const [result] = await pool.query(
      'INSERT INTO turns (tontine_id, member_id, ordre_passage, mois_reception) VALUES (?, ?, ?, ?)',
      [tontineId, member_id, ordre_passage, mois_reception]
    );
    res.status(201).json({ id: result.insertId, member_id, tontine_id: tontineId, ordre_passage, mois_reception });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getSummary = async (req, res) => {
  try {
    const [totalRows] = await pool.query('SELECT SUM(montant) as total FROM payments WHERE tontine_id = ?', [req.params.tontineId]);
    const [memberCount] = await pool.query('SELECT COUNT(*) as count FROM members WHERE tontine_id = ?', [req.params.tontineId]);
    res.json({
      total_collecte: totalRows[0].total || 0,
      nombre_membres: memberCount[0].count
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
