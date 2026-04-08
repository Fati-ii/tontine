import React, { useState } from 'react';

const API_URL = 'http://localhost:5000/api';

function PaymentForm({ tontineId, members, onPaymentAdded }) {
  const [selectedMember, setSelectedMember] = useState('');
  const [montant, setMontant] = useState('');
  const [periode, setPeriode] = useState('');

  const submitForm = async (e) => {
    e.preventDefault();
    if (!selectedMember || !montant || !periode) return;

    await fetch(`${API_URL}/tontines/${tontineId}/payments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        member_id: selectedMember, 
        montant: parseFloat(montant), 
        periode_nom: periode 
      })
    });
    
    setSelectedMember('');
    setMontant('');
    setPeriode('');
    onPaymentAdded(); // Dire au parent de rafraîchir la liste
  };

  return (
    <form onSubmit={submitForm} className="grid grid-cols-1 sm:grid-cols-4 gap-2 mb-6 bg-slate-50 p-4 rounded-lg border border-slate-100">
      <select required value={selectedMember} onChange={e => setSelectedMember(e.target.value)} className="tontine-input">
        <option value="">-- Membre --</option>
        {members.map(m => <option key={m.id} value={m.id}>{m.prenom} {m.nom}</option>)}
      </select>
      <input type="number" placeholder="Montant" required value={montant} onChange={e => setMontant(e.target.value)} className="tontine-input" />
      <input type="text" placeholder="Mois/Période" required value={periode} onChange={e => setPeriode(e.target.value)} className="tontine-input" />
      <button type="submit" className="tontine-btn-blue !bg-green-600 hover:!bg-green-700">Valider</button>
    </form>
  );
}

export default PaymentForm;
