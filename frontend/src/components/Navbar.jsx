import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-blue-600 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo / Titre */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold tracking-tight hover:text-blue-100 transition-colors">
              Suivi des Tontines
            </Link>
          </div>

          {/* Liens de navigation */}
          <div className="hidden md:flex space-x-8">
            <Link
              to="/"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${isActive('/') ? 'bg-blue-700 text-white shadow-inner' : 'hover:bg-blue-500'
                }`}
            >
              Mes Tontines
            </Link>
            <Link
              to="/nouvelle-tontine"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${isActive('/nouvelle-tontine') ? 'bg-blue-700 text-white shadow-inner' : 'hover:bg-blue-500'
                }`}
            >
              Nouvelle Tontine
            </Link>
          </div>

          {/* Menu Mobile (Indicateur visuel simple) */}
          <div className="md:hidden flex items-center">
            <Link to="/nouvelle-tontine" className="bg-blue-500 p-2 rounded-lg text-xs font-bold uppercase">
              + Créer
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
