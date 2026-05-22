import type { Metadata } from 'next';
import DemarchePage from '@/components/DemarchePage';

export const metadata: Metadata = {
  title: 'Suspension de permis : démarches pour le récupérer',
  description:
    'Permis suspendu pour 6 mois ou plus ? Test psychotechnique obligatoire. Démarches expliquées, durée, coût, documents. Réservez avec un psychologue AACC.',
  alternates: { canonical: 'https://www.aacc77.fr/demarches/suspension' },
  keywords: ['suspension permis', 'permis suspendu', 'récupérer permis après suspension', 'test psychotechnique suspension'],
};

const data = {
  eyebrow: 'Suspension de permis',
  titre: 'Permis suspendu ?',
  titreEmphasis: 'Voici comment le récupérer.',
  intro: "Une suspension de 6 mois ou plus rend obligatoire le passage d'un test psychotechnique avant de récupérer votre permis. Ce guide vous accompagne pas à pas.",
  qui: 'Suspension administrative ou judiciaire de 6 mois ou plus (alcool, vitesse excessive, stupéfiants…)',
  duree: '2 à 6 semaines',
  cout: '~120 à 160 €',
  etapes: [
    { titre: 'Vérifiez votre situation', description: 'Récupérez votre arrêté de suspension. Si la durée est inférieure à 6 mois, le test n\'est généralement pas obligatoire (vérifiez avec votre préfecture).' },
    { titre: 'Réservez votre test psychotechnique', description: 'Choisissez un psychologue agréé AACC près de chez vous. Comptez 80 à 120 € selon le département. Réservation en ligne, créneau sous 7 jours en moyenne.' },
    { titre: 'Passez le test (~45 min)', description: 'Entretien avec le psychologue puis 5 exercices sur ordinateur. Document officiel remis le jour même, valable 6 mois.' },
    { titre: 'Visite médicale chez médecin agréé', description: 'Avec votre résultat de test psychotechnique, prenez RDV chez un médecin agréé par la préfecture. Coût : ~36 €. Présentez tous vos documents médicaux.' },
    { titre: 'Récupération du permis à la préfecture', description: 'Une fois la fin de la suspension atteinte, le médecin agréé envoie son avis à la préfecture. Vous récupérez votre permis sans repasser d\'examen (sauf cas particuliers).' },
  ],
  documents: [
    'Pièce d\'identité en cours de validité',
    'Arrêté préfectoral de suspension (ou jugement)',
    'Permis suspendu (ou photocopie)',
    'Justificatif de domicile de moins de 3 mois',
    '4 photos d\'identité aux normes',
    'Résultats d\'examens médicaux récents (selon motif de la suspension)',
  ],
  questions: [
    { q: 'Le test est-il obligatoire pour toutes les suspensions ?', a: 'Non. Pour les suspensions de moins de 6 mois, le test n\'est généralement pas exigé. Au-delà, il devient obligatoire dans la quasi-totalité des cas. Vérifiez auprès de votre préfecture en cas de doute.' },
    { q: 'Puis-je passer le test avant la fin de la suspension ?', a: 'Oui, et c\'est même recommandé. Le résultat étant valable 6 mois, anticipez de 1 à 2 mois la fin de votre suspension pour optimiser le timing avec la visite médicale.' },
    { q: 'Combien de temps avant la visite médicale dois-je passer le test ?', a: 'Le test doit dater de moins de 6 mois au moment de la visite médicale. Idéalement, prévoyez la visite médicale dans les 1 à 3 mois suivant le test psychotechnique.' },
    { q: 'Que se passe-t-il en cas d\'échec ?', a: 'Le taux de réussite est de 99 % sur le réseau AACC. En cas d\'échec, une contre-visite est généralement proposée (avec un délai d\'attente, parfois payante). Notre entraînement gratuit aide à éviter ce scénario.' },
  ],
};

export default function SuspensionPage() {
  return <DemarchePage data={data} />;
}
