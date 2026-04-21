export const membres = [
  { id: 1, nom: 'Youssef Alami', email: 'youssef@echecs.ma', elo: 1850, niveau: 'Expert', ville: 'Casablanca', dateInscription: '2023-01-15' },
  { id: 2, nom: 'Sara Benali', email: 'sara@echecs.ma', elo: 1620, niveau: 'Avancé', ville: 'Rabat', dateInscription: '2023-03-20' },
  { id: 3, nom: 'Karim Tazi', email: 'karim@echecs.ma', elo: 1480, niveau: 'Intermédiaire', ville: 'Fès', dateInscription: '2023-05-10' },
  { id: 4, nom: 'Nadia Chraibi', email: 'nadia@echecs.ma', elo: 1390, niveau: 'Intermédiaire', ville: 'Marrakech', dateInscription: '2023-07-01' },
  { id: 5, nom: 'Omar Fassi', email: 'omar@echecs.ma', elo: 1250, niveau: 'Débutant', ville: 'Tanger', dateInscription: '2024-01-05' },
  { id: 6, nom: 'Leila Mansouri', email: 'leila@echecs.ma', elo: 1710, niveau: 'Expert', ville: 'Casablanca', dateInscription: '2022-11-12' },
  { id: 7, nom: 'Hassan Ouali', email: 'hassan@echecs.ma', elo: 1560, niveau: 'Avancé', ville: 'Agadir', dateInscription: '2023-09-18' },
  { id: 8, nom: 'Fatima Zouak', email: 'fatima@echecs.ma', elo: 1320, niveau: 'Intermédiaire', ville: 'Meknès', dateInscription: '2024-02-14' },
];

export const tournois = [
  {
    id: 1, nom: 'Championnat National 2025', dateDebut: '2025-05-10', dateFin: '2025-05-15',
    lieu: 'Casablanca', statut: 'À venir', participants: 16, maxParticipants: 32,
    description: 'Tournoi annuel national ouvert à tous les membres.'
  },
  {
    id: 2, nom: 'Coupe du Ramadan', dateDebut: '2025-03-01', dateFin: '2025-03-05',
    lieu: 'Rabat', statut: 'Terminé', participants: 12, maxParticipants: 16,
    description: 'Tournoi spécial Ramadan avec système suisse.'
  },
  {
    id: 3, nom: 'Open de Printemps', dateDebut: '2025-04-20', dateFin: '2025-04-22',
    lieu: 'Fès', statut: 'En cours', participants: 8, maxParticipants: 8,
    description: 'Tournoi rapide format blitz.'
  },
];

export const matchs = [
  { id: 1, tournoiId: 2, joueurBlanc: 'Youssef Alami', joueurNoir: 'Sara Benali', resultat: '1-0', date: '2025-03-01', ronde: 1 },
  { id: 2, tournoiId: 2, joueurBlanc: 'Leila Mansouri', joueurNoir: 'Karim Tazi', resultat: '½-½', date: '2025-03-01', ronde: 1 },
  { id: 3, tournoiId: 2, joueurBlanc: 'Hassan Ouali', joueurNoir: 'Nadia Chraibi', resultat: '0-1', date: '2025-03-02', ronde: 2 },
  { id: 4, tournoiId: 3, joueurBlanc: 'Youssef Alami', joueurNoir: 'Leila Mansouri', resultat: '1-0', date: '2025-04-20', ronde: 1 },
];

export const lecons = [
  {
    id: 1, titre: 'Les bases des ouvertures', niveau: 'Débutant',
    categorie: 'Ouverture', auteur: 'Admin',
    contenu: `Les ouvertures aux échecs sont cruciales pour contrôler le centre et développer vos pièces rapidement.

**Principes fondamentaux :**
1. Contrôlez le centre avec vos pions (e4, d4, e5, d5)
2. Développez vos cavaliers et fous avant les tours et la dame
3. Roquez tôt pour mettre votre roi en sécurité
4. Ne déplacez pas la même pièce deux fois en ouverture
5. Ne sortez pas votre dame trop tôt

**Ouvertures recommandées pour débutants :**
- Partie Italienne (1.e4 e5 2.Cf3 Cc6 3.Fc4)
- Défense Sicilienne (1.e4 c5)
- Gambit Dame (1.d4 d5 2.c4)`,
    dateCreation: '2024-12-01'
  },
  {
    id: 2, titre: 'Tactiques : La fourchette', niveau: 'Intermédiaire',
    categorie: 'Tactique', auteur: 'Admin',
    contenu: `La fourchette est une tactique où une pièce attaque simultanément deux pièces adverses.

**Types de fourchettes :**
- Fourchette de cavalier : la plus courante car le cavalier saute par-dessus les pièces
- Fourchette de pion : souvent décisive en finale
- Fourchette de dame : très puissante mais risquée

**Exemple classique :**
Le cavalier en e5 peut attaquer simultanément le roi en g6 et la tour en c4, forçant une perte de matériel.

**Exercice :** Cherchez toujours les cases où votre cavalier peut attaquer deux pièces importantes en même temps.`,
    dateCreation: '2025-01-10'
  },
  {
    id: 3, titre: 'Les finales de pions', niveau: 'Avancé',
    categorie: 'Finale', auteur: 'Admin',
    contenu: `Les finales de pions sont fondamentales. Maîtriser l'opposition et la règle du carré est essentiel.

**L'opposition :**
Deux rois sont en opposition quand ils se font face avec une case entre eux. Le joueur qui n'a pas le trait a l'opposition.

**La règle du carré :**
Pour savoir si un roi peut rattraper un pion passé, tracez un carré depuis le pion jusqu'à la 8ème rangée. Si le roi adverse peut entrer dans ce carré, il rattrape le pion.

**Positions clés à connaître :**
- Roi et pion contre roi : victoire ou nulle selon la position
- Pions passés connectés : généralement gagnants`,
    dateCreation: '2025-02-05'
  },
  {
    id: 4, titre: 'Le mat du couloir', niveau: 'Débutant',
    categorie: 'Mat', auteur: 'Admin',
    contenu: `Le mat du couloir (ou mat de la 1ère rangée) est l'un des mats les plus fréquents en partie amateur.

**Comment l'éviter :**
- Créez une case de fuite pour votre roi en avançant un pion devant lui (g3, h3 ou f3)
- Surveillez toujours la 1ère rangée quand vos pièces lourdes sont actives

**Comment l'exploiter :**
- Placez votre tour ou dame sur la 1ère rangée adverse
- Assurez-vous que le roi adverse n'a pas de case de fuite
- Utilisez vos autres pièces pour couper les cases de fuite`,
    dateCreation: '2025-03-01'
  },
];

export const classement = [...membres].sort((a, b) => b.elo - a.elo);
