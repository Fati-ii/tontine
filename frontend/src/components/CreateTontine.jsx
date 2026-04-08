import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const API_URL = 'http://localhost:5000/api';

function CreateTontine() {
  const [nom, setNom] = useState('');
  const [montant, setMontant] = useState('');
  const [frequence, setFrequence] = useState('mensuelle');
  const navigate = useNavigate();

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/tontines`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nom, montant_cotisation: montant, frequence })
      });
      if (res.ok) {
        // Redirection vers la liste des tontines après création
        navigate('/');
      }
    } catch (error) {
      console.error("Erreur de création :", error);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <Link to="/" className="text-blue-600 hover:text-blue-800 font-medium">
          &larr; Retour à la liste
        </Link>
      </div>

      <section className="tontine-card">
        <h2 className="text-2xl font-bold mb-6 text-blue-700">Créer une Nouvelle Tontine</h2>
        <form onSubmit={handleCreate} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Nom de la Tontine</label>
            <input 
              type="text" required 
              value={nom} onChange={e => setNom(e.target.value)}
              className="tontine-input py-3" 
              placeholder="Ex : Tontine de l'Amitié" 
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Montant de la cotisation (XOF)</label>
            <input 
              type="number" required 
              value={montant} onChange={e => setMontant(e.target.value)}
              className="tontine-input py-3" 
              placeholder="Ex : 50000" 
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Fréquence des tours</label>
            <select 
              value={frequence} onChange={e => setFrequence(e.target.value)}
              className="tontine-input py-3"
            >
              <option value="mensuelle">Mensuelle (Chaque mois)</option>
              <option value="hebdomadaire">Hebdomadaire (Chaque semaine)</option>
            </select>
          </div>
          <button type="submit" className="tontine-btn-blue w-full py-4 text-lg font-bold">
            Confirmer la création
          </button>
        </form>
      </section>
    </div>
  );
}

export default CreateTontine;
