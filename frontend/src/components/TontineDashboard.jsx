import React from 'react';
import { useParams, Link } from 'react-router-dom';
import MembersManager from './MembersManager';
import PaymentTracker from './PaymentTracker';
import SummaryBoard from './SummaryBoard';
import TurnManager from './TurnManager';

function TontineDashboard() {
  const { id } = useParams();
  const [members, setMembers] = React.useState([]);

  // Fetch members here to pass them to children that need the list
  React.useEffect(() => {
    fetch(`http://localhost:5000/api/tontines/${id}/members`)
      .then(res => res.json())
      .then(data => setMembers(data));
  }, [id]);

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4 mb-6">
        <Link to="/" className="text-blue-600 hover:text-blue-800 font-bold flex items-center">
          Retour
        </Link>
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Tableau de Bord</h2>
      </div>

      {/* 5. Tableau Récapitulatif (KPIs) */}
      <SummaryBoard tontineId={id} members={members} />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* 1. Gestion des membres */}
        <MembersManager tontineId={id} />
        
        {/* 4. Gestion des tours */}
        <TurnManager tontineId={id} members={members} />
        
        {/* 3. Suivi des paiements (Historique inclus) */}
        <div className="xl:col-span-2">
          <PaymentTracker tontineId={id} />
        </div>
      </div>
    </div>
  );
}

export default TontineDashboard;
