import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import tontineRoutes from './routes/tontineRoutes.js';
import memberRoutes from './routes/memberRoutes.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// --- ROUTES ---
app.use('/api/tontines', tontineRoutes);
app.use('/api/members', memberRoutes);

// Route de test
app.get('/', (req, res) => {
  res.send('Serveur Tontine opérationnel !');
});

// Start Server
app.listen(port, () => {
  console.log(`Serveur demarre : http://localhost:${port}`);
});
