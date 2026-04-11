import express from 'express';
import cors from 'cors';

import tontineRoutes from './routes/tontineRoutes.js';
import memberRoutes from './routes/memberRoutes.js';


const app = express();
const port = 5000;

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
