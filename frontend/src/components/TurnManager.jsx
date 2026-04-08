import React, { useState, useEffect } from 'react';

const API_URL = 'http://localhost:5000/api';

function TurnManager({ tontineId, members }) {
  const [turns, setTurns] = useState([]);
  const [selectedMember, setSelectedMember] = useState('');
  const [ordre, setOrdre] = useState('');
  const [mois, setMois] = useState('');

  useEffect(() => {
    fetchTurns();
  }, [tontineId]);

  const fetchTurns = async () => {
    try {
      const res = await fetch(`${API_URL}/tontines/${tontineId}/turns`);
      const data = await res.json();
      setTurns(data);
    } catch (error) {
      console.error("Erreur récupération tours", error);
    }
  };

  const handleAddTurn = async (e) => {
    e.preventDefault();
    if (!selectedMember || !ordre || !mois) return;

    try {
      const res = await fetch(`${API_URL}/tontines/${tontineId}/turns`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ member_id: selectedMember, ordre_passage: ordre, mois_reception: mois })
      });
      if (res.ok) {
        setSelectedMember('');
        setOrdre('');
        setMois('');
        fetchTurns();
      }
    } catch (error) {
      console.error("Erreur ajout tour", error);
    }
  };

  return (
    <div className="tontine-card">
      <h3 className="tontine-title">Gestion des Tours</h3>
      
      <form onSubmit={handleAddTurn} className="grid grid-cols-1 sm:grid-cols-4 gap-2 mb-6">
        <select required value={selectedMember} onChange={e => setSelectedMember(e.target.value)} className="tontine-input">
          <option value="">-- Bénéficiaire --</option>
          {members.map(m => <option key={m.id} value={m.id}>{m.prenom} {m.nom}</option>)}
        </select>
        <input type="number" placeholder="Ordre" required value={ordre} onChange={e => setOrdre(e.target.value)} className="tontine-input" />
        <input type="text" placeholder="Mois" required value={mois} onChange={e => setMois(e.target.value)} className="tontine-input" />
        <button type="submit" className="tontine-btn-blue">Fixer Tour</button>
      </form>

      <div className="space-y-3">
        {turns.length === 0 ? (
          <p className="text-sm text-slate-500 italic">Aucun ordre de passage défini.</p>
        ) : (
          turns.map(t => (
            <div key={t.id} className="flex items-center justify-between p-3 bg-blue-50 border border-blue-100 rounded-lg">
              <div className="flex items-center space-x-4">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-xs">{t.ordre_passage}</span>
                <div>
                  <p className="font-semibold text-slate-800">{t.prenom} {t.nom}</p>
                  <p className="text-xs text-blue-600 font-medium">Reçoit en : {t.mois_reception}</p>
                </div>
              </div>
              {/* Indicateur de tour actuel (basé sur le mois actuel si nécessaire, ici illustratif) */}
              {t.ordre_passage === 1 && <span className="bg-green-100 text-green-700 text-[10px] px-2 py-1 rounded-full font-bold uppercase tracking-wider">Bénéficiaire Actuel</span>}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default TurnManager;
