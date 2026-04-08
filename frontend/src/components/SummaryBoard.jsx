import React, { useState, useEffect } from 'react';

const API_URL = 'http://localhost:5000/api';

function SummaryBoard({ tontineId, payments, members }) {
  const [summary, setSummary] = useState({ total_collecte: 0, nombre_membres: 0 });

  useEffect(() => {
    fetchSummary();
  }, [tontineId, payments]); // Update summary when payments change

  const fetchSummary = async () => {
    try {
      const res = await fetch(`${API_URL}/tontines/${tontineId}/summary`);
      const data = await res.json();
      setSummary(data);
    } catch (error) {
      console.error("Erreur de résumé", error);
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-8">
      <div className="tontine-card">
        <p className="text-sm font-medium text-slate-500 uppercase">Total Collecté</p>
        <p className="text-3xl font-bold text-blue-600 mt-1">{summary.total_collecte} XOF</p>
      </div>
      
      <div className="tontine-card">
        <p className="text-sm font-medium text-slate-500 uppercase">Membres Actifs</p>
        <p className="text-3xl font-bold text-slate-800 mt-1">{summary.nombre_membres}</p>
      </div>

      <div className="tontine-card !border-l-4 !border-l-blue-500">
        <p className="text-sm font-medium text-slate-500 uppercase">Statut Global</p>
        <p className="text-xl font-semibold text-green-600 mt-2">En cours</p>
      </div>
    </div>
  );
}

export default SummaryBoard;
