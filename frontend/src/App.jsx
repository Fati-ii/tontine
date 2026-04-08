import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import TontinesList from './components/TontinesList';
import TontineDashboard from './components/TontineDashboard';
import CreateTontine from './components/CreateTontine';
import Navbar from './components/Navbar';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50">
        <Navbar />

        <main className="max-w-7xl mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<TontinesList />} />
            <Route path="/nouvelle-tontine" element={<CreateTontine />} />
            <Route path="/tontine/:id" element={<TontineDashboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
