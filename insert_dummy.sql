USE tontine_db;

-- 1. Insérer une Tontine d'exemple
INSERT INTO tontines (nom, montant_cotisation, frequence)
VALUES ('Tontine des Amis', 20000, 'mensuelle');

-- 2. Insérer des membres pour cette Tontine 
INSERT INTO members (tontine_id, nom, prenom, telephone)
VALUES 
(1, 'Diop', 'Anta', '771234567'),
(1, 'Diallo', 'Maimouna', '771234567'),
(1, 'Mbaye', 'Oumar', '771234567'),
(1, 'Traoré', 'Awa', '771234567');

-- 3. Oumar et Awa ont payé pour Janvier 2026
INSERT INTO payments (member_id, tontine_id, montant, periode_nom, status)
VALUES
(3, 1, 20000, 'Janvier 2026', 'payé'),
(4, 1, 20000, 'Janvier 2026', 'payé');
