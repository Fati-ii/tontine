import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const API_URL = 'http://localhost:5000/api';

function TontinesList() {
  const [tontines, setTontines] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTontines();
  }, []);

  const fetchTontines = async () => {
    try {
      const response = await fetch(`${API_URL}/tontines`);
      const data = await response.json();
      setTontines(data);
    } catch (error) {
      console.error("Erreur lors de la récupération :", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <section>
        {loading ? (
          <div className="text-slate-500">Chargement des données...</div>
        ) : tontines.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border border-slate-200 shadow-sm">
            <p className="text-slate-500 italic mb-4">Aucune tontine pour le moment.</p>
            <Link to="/nouvelle-tontine" className="tontine-btn-blue inline-block">
              Créer ma première tontine
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tontines.map((t) => (
              <div key={t.id} className="tontine-card !border-blue-100 flex flex-col justify-between hover:shadow-md">
                <div>
                  <h3 className="font-bold text-lg text-slate-900">{t.nom}</h3>
                  <p className="text-sm text-slate-500 mt-1 capitalize">{t.frequence}</p>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-50 flex justify-between items-center">
                  <span className="font-semibold text-blue-600">{t.montant_cotisation} XOF</span>
                  <Link to={`/tontine/${t.id}`} className="bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors px-4 py-2 rounded-lg font-medium text-sm text-center">
                    Ouvrir
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default TontinesList;
