CREATE DATABASE IF NOT EXISTS tontine_db;
USE tontine_db;

CREATE TABLE IF NOT EXISTS tontines (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(255) NOT NULL,
  description TEXT,
  montant_cotisation DECIMAL(10, 2) NOT NULL,
  frequence ENUM('mensuelle', 'hebdomadaire') DEFAULT 'mensuelle',
  date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS members (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tontine_id INT NOT NULL,
  nom VARCHAR(100) NOT NULL,
  prenom VARCHAR(100) NOT NULL,
  telephone VARCHAR(20),
  date_inscription TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (tontine_id) REFERENCES tontines(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  member_id INT NOT NULL,
  tontine_id INT NOT NULL,
  montant DECIMAL(10, 2) NOT NULL,
  periode_nom VARCHAR(100) NOT NULL, -- e.g., 'Janvier 2024' ou 'Semaine 1'
  date_paiement TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status ENUM('payé', 'en retard') DEFAULT 'payé',
  FOREIGN KEY (member_id) REFERENCES members(id) ON DELETE CASCADE,
  FOREIGN KEY (tontine_id) REFERENCES tontines(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS turns (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tontine_id INT NOT NULL,
  member_id INT NOT NULL,
  ordre_passage INT NOT NULL,
  mois_reception VARCHAR(100),
  is_completed BOOLEAN DEFAULT FALSE,
  FOREIGN KEY (member_id) REFERENCES members(id) ON DELETE CASCADE,
  FOREIGN KEY (tontine_id) REFERENCES tontines(id) ON DELETE CASCADE
);
