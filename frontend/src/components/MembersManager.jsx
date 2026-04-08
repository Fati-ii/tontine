import React, { useState, useEffect } from 'react';

const API_URL = 'http://localhost:5000/api';

function MembersManager({ tontineId }) {
  const [members, setMembers] = useState([]);
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [telephone, setTelephone] = useState('');

  useEffect(() => {
    fetchMembers();
  }, [tontineId]);

  const fetchMembers = async () => {
    try {
      const res = await fetch(`${API_URL}/tontines/${tontineId}/members`);
      const data = await res.json();
      setMembers(data);
    } catch (error) {
      console.error("Erreur récupération membres", error);
    }
  };

  const handleAddMember = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/tontines/${tontineId}/members`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nom, prenom, telephone })
      });
      if (res.ok) {
        setNom('');
        setPrenom('');
        setTelephone('');
        fetchMembers();
      }
    } catch (error) {
      console.error("Erreur d'ajout", error);
    }
  };

  const handleDeleteMember = async (memberId) => {
    try {
      const res = await fetch(`${API_URL}/members/${memberId}`, { method: 'DELETE' });
      if (res.ok) {
        fetchMembers();
      }
    } catch (error) {
      console.error("Erreur de suppression", error);
    }
  };

  return (
    <div className="tontine-card">
      <h3 className="tontine-title">Membres ({members.length})</h3>
      
      <form onSubmit={handleAddMember} className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-6">
        <input 
          type="text" placeholder="Prénom" required value={prenom} onChange={e => setPrenom(e.target.value)}
          className="tontine-input" 
        />
        <input 
          type="text" placeholder="Nom" required value={nom} onChange={e => setNom(e.target.value)}
          className="tontine-input" 
        />
        <div className="flex gap-2">
          <input 
            type="text" placeholder="Téléphone" value={telephone} onChange={e => setTelephone(e.target.value)}
            className="tontine-input" 
          />
          <button type="submit" className="tontine-btn-blue px-4">+</button>
        </div>
      </form>

      <ul className="space-y-2">
        {members.map(m => (
          <li key={m.id} className="flex justify-between items-center py-2 px-3 bg-slate-50 rounded-lg border border-slate-100">
            <div>
              <span className="font-medium text-slate-800">{m.prenom} {m.nom}</span>
              {m.telephone && <span className="text-sm text-slate-500 ml-2">({m.telephone})</span>}
            </div>
            <button onClick={() => handleDeleteMember(m.id)} className="text-red-500 hover:text-red-700 text-sm">
              Retirer
            </button>
          </li>
        ))}
        {members.length === 0 && (
          <p className="text-sm text-slate-500 italic">Aucun membre ajouté pour le moment.</p>
        )}
      </ul>
    </div>
  );
}

export default MembersManager;
