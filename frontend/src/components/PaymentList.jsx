import React from 'react';

function PaymentList({ payments, members, loading }) {
  const getMemberName = (id) => {
    const member = members.find(m => m.id === id);
    return member ? `${member.prenom} ${member.nom}` : 'Inconnu';
  };

  if (loading) return <p className="text-sm text-slate-500">Chargement...</p>;
  if (payments.length === 0) return <p className="text-sm text-slate-500 italic">Aucun paiement enregistré.</p>;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm border-collapse">
        <thead>
          <tr className="border-b border-slate-200 text-slate-600">
            <th className="pb-2 font-medium">Date</th>
            <th className="pb-2 font-medium">Membre</th>
            <th className="pb-2 font-medium">Période</th>
            <th className="pb-2 font-medium text-right">Montant</th>
          </tr>
        </thead>
        <tbody>
          {payments.map(p => (
            <tr key={p.id} className="border-b border-slate-100 hover:bg-slate-50">
              <td className="py-2 text-slate-500">{new Date(p.date_paiement).toLocaleDateString('fr-FR')}</td>
              <td className="py-2 font-medium text-slate-800">{getMemberName(p.member_id)}</td>
              <td className="py-2 text-slate-600">{p.periode_nom}</td>
              <td className="py-2 text-right font-semibold text-green-600">{p.montant} XOF</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PaymentList;
