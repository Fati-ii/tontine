import pool from '../config/db.js';

export const getMembers = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM members WHERE tontine_id = ?', [req.params.tontineId]);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createMember = async (req, res) => {
  const { nom, prenom, telephone } = req.body;
  const tontineId = req.params.tontineId;
  try {
    const [result] = await pool.query(
      'INSERT INTO members (tontine_id, nom, prenom, telephone) VALUES (?, ?, ?, ?)',
      [tontineId, nom, prenom, telephone]
    );
    res.status(201).json({ id: result.insertId, tontine_id: tontineId, nom, prenom, telephone });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteMember = async (req, res) => {
  try {
    await pool.query('DELETE FROM members WHERE id = ?', [req.params.id]);
    res.json({ message: 'Membre supprimé avec succès' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
