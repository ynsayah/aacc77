import type { Metadata } from 'next';
import DemarchePage from '@/components/DemarchePage';

export const metadata: Metadata = {
  title: 'Annulation de permis : démarches pour le repasser',
  description:
    "Permis annulé par décision judiciaire ? Test psychotechnique, visite médicale, code, conduite : toutes les étapes pour récupérer votre permis avec l'AACC.",
  alternates: { canonical: 'https://www.aacc77.fr/demarches/annulation' },
  keywords: ['annulation permis', 'permis annulé', 'récupérer permis annulé', 'repasser permis après annulation'],
};

const data = {
  eyebrow: 'Annulation de permis',
  titre: 'Permis annulé ?',
  titreEmphasis: 'On vous guide pour le reconstruire.',
  intro: "Une annulation judiciaire vous oblige à tout reprendre : tests psychotechniques, visite médicale, code de la route, conduite. Long mais parfaitement franchissable.",
  qui: "Annulation judiciaire prononcée par un tribunal correctionnel (récidive alcool, blessures involontaires, délit de fuite, refus d'obtempérer…)",
  duree: '3 à 9 mois',
  cout: '~600 à 1 500 €',
  etapes: [
    { titre: 'Respectez le délai d\'interdiction', description: "Le jugement précise une durée pendant laquelle vous ne pouvez pas repasser le permis (souvent 6 mois à 3 ans). Aucune démarche possible avant la fin de ce délai." },
    { titre: 'Passez le test psychotechnique', description: "Réservez avec un psychologue agréé AACC. Test d'environ 45 minutes, résultat le jour même. Tarif : 80 à 120 € selon le département." },
    { titre: 'Visite médicale chez médecin agréé', description: "Avec votre résultat de test psychotechnique, prenez RDV chez un médecin agréé. Il évalue votre aptitude médicale et délivre un avis favorable ou défavorable." },
    { titre: 'Demande de nouveau permis (réf. 02)', description: "Constituez un dossier complet (formulaire Cerfa 14948, photos, justificatifs) à transmettre à l'ANTS. Vous recevrez votre NEPH (numéro de candidat)." },
    { titre: 'Repassez le code de la route', description: "Code obligatoire dans tous les cas. Vous pouvez le passer dans n'importe quel centre agréé (~30 €). Validité : 5 ans." },
    { titre: 'Repassez la conduite', description: "Selon l'ancienneté de votre permis avant annulation, vous repassez la conduite via une auto-école classique ou en candidat libre. Comptez 600 à 1 200 € selon votre niveau." },
  ],
  documents: [
    "Pièce d'identité en cours de validité",
    'Décision judiciaire d\'annulation (jugement)',
    'Avis favorable du médecin agréé',
    'Résultat favorable du test psychotechnique',
    'Justificatif de domicile de moins de 3 mois',
    "4 photos d'identité aux normes",
    'Formulaire Cerfa 14948 complété',
  ],
  questions: [
    { q: 'Suis-je obligé de repasser le code et la conduite ?', a: "Oui, sauf cas très particuliers. L'annulation efface votre permis : vous devez tout repasser. Si votre permis avait moins de 3 ans avant annulation, vous devez aussi repasser la période probatoire." },
    { q: 'Combien de temps avant la fin de l\'interdiction puis-je faire le test ?', a: "Le test psychotechnique est valable 6 mois. Vous pouvez le passer dans les 6 mois précédant la fin de votre interdiction de repasser le permis. La visite médicale suit dans la foulée." },
    { q: 'Est-ce que je peux conduire avec un permis étranger ?', a: "Non. L'annulation s'applique à tout permis de conduire en France. Conduire avec un permis étranger pendant la période d'interdiction est puni des mêmes peines que la conduite sans permis." },
    { q: 'Combien de temps pour récupérer mon permis au total ?', a: "Comptez 3 à 9 mois en moyenne après la fin de votre période d'interdiction : 2 semaines pour tests et visite, 1 à 3 mois pour le code, 2 à 6 mois pour la conduite." },
  ],
};

export default function AnnulationPage() {
  return <DemarchePage data={data} />;
}
