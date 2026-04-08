import React, { useState, useEffect } from 'react';
import PaymentForm from './PaymentForm';
import PaymentList from './PaymentList';

const API_URL = 'http://localhost:5000/api';

function PaymentTracker({ tontineId }) {
  const [payments, setPayments] = useState([]);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Charger les données au démarrage
  const fetchData = async () => {
    setLoading(true);
    const payRes = await fetch(`${API_URL}/tontines/${tontineId}/payments`);
    const memRes = await fetch(`${API_URL}/tontines/${tontineId}/members`);
    setPayments(await payRes.json());
    setMembers(await memRes.json());
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [tontineId]);

  return (
    <div className="tontine-card">
      <h3 className="tontine-title">Suivi des Paiements</h3>
      
      {/* 1. Composant du formulaire */}
      <PaymentForm 
        tontineId={tontineId} 
        members={members} 
        onPaymentAdded={fetchData} 
      />

      {/* 2. Composant de la liste/tableau */}
      <PaymentList 
        payments={payments} 
        members={members} 
        loading={loading} 
      />
    </div>
  );
}

export default PaymentTracker;
