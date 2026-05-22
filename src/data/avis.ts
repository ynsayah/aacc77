export type Avis = {
  nom: string;
  ville: string;
  rating: number;
  date: string;
  body: string;
  contexte?: string;
};

export const avis: Avis[] = [
  {
    nom: 'Élodie M.',
    ville: 'Lyon — 38 ans',
    rating: 5,
    date: '2024-11-12',
    body: 'J\'avais une boule au ventre avant le test. La psychologue m\'a tout de suite mise à l\'aise, on a parlé sereinement. Test passé en 45 minutes, résultat le jour même. À mille lieues des "usines" dont j\'avais entendu parler.',
    contexte: 'Annulation administrative',
  },
  {
    nom: 'Martin L.',
    ville: 'Bordeaux — 52 ans',
    rating: 5,
    date: '2024-12-03',
    body: 'Après une suspension de 8 mois, j\'avais besoin de retrouver mon permis vite pour le boulot. Trouvé un RDV à 15 min de chez moi en 2 clics. Tarif transparent, pas de mauvaise surprise. Bravo.',
    contexte: 'Suspension > 6 mois',
  },
  {
    nom: 'Yasmine T.',
    ville: 'Paris — 29 ans',
    rating: 5,
    date: '2025-01-22',
    body: 'J\'apprécie le côté humain de l\'association. Pas une usine à tests, vraiment des psychologues qui prennent le temps. La prépa gratuite en ligne m\'a beaucoup aidée à arriver détendue.',
    contexte: 'Invalidation',
  },
  {
    nom: 'Hervé D.',
    ville: 'Toulouse — 64 ans',
    rating: 5,
    date: '2024-10-08',
    body: 'À mon âge, j\'avais peur de paraître ridicule devant les exercices. La psychologue a été parfaite, patiente, claire. Test réussi du premier coup. Et l\'accueil au téléphone est en plus !',
    contexte: 'Suspension',
  },
  {
    nom: 'Kévin B.',
    ville: 'Lille — 33 ans',
    rating: 5,
    date: '2025-02-14',
    body: 'Réservation simple, prix annoncé, pas de surprise au paiement. Tout l\'inverse de ce que j\'avais vu ailleurs. Merci à toute l\'équipe.',
    contexte: 'Annulation',
  },
  {
    nom: 'Aïcha R.',
    ville: 'Marseille — 45 ans',
    rating: 5,
    date: '2024-12-19',
    body: 'Je redoutais le test mais il s\'est très bien passé. L\'entraînement gratuit donné juste après ma réservation m\'a permis de m\'entraîner pendant 10 jours, j\'étais bien préparée.',
    contexte: 'Invalidation',
  },
  {
    nom: 'Romain F.',
    ville: 'Nantes — 27 ans',
    rating: 5,
    date: '2025-01-05',
    body: 'Centre bien situé, psychologue très professionnel. RDV à 18h après le travail, c\'est top. Résultat favorable obtenu, dossier préfecture finalisé 3 semaines après.',
    contexte: 'Suspension',
  },
  {
    nom: 'Christine V.',
    ville: 'Rennes — 58 ans',
    rating: 5,
    date: '2024-11-29',
    body: 'On sent que c\'est une association, pas un business. Aucune pub envahissante, aucune relance commerciale après le test. Service propre.',
    contexte: 'Suspension',
  },
  {
    nom: 'Adrien C.',
    ville: 'Strasbourg — 41 ans',
    rating: 5,
    date: '2025-02-28',
    body: 'Excellent suivi par mail. La confirmation, le rappel 48h avant, les indications d\'accès au cabinet. Du sérieux.',
    contexte: 'Annulation',
  },
];

export const statsAvis = {
  total: 8247,
  moyenne: 4.9,
  reussite: 99,
};
