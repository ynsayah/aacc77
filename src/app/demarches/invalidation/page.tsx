import type { Metadata } from 'next';
import DemarchePage from '@/components/DemarchePage';

export const metadata: Metadata = {
  title: 'Invalidation de permis (lettre 48SI) : démarches pour le récupérer',
  description:
    "Lettre 48SI reçue, permis invalidé pour solde de points nul ? Test psychotechnique, visite médicale, dossier ANTS : toutes les étapes pour récupérer votre permis.",
  alternates: { canonical: 'https://www.aacc77.fr/demarches/invalidation' },
  keywords: ['invalidation permis', 'lettre 48SI', 'permis invalidé', 'solde points zéro', 'récupérer permis invalidé'],
};

const data = {
  eyebrow: 'Invalidation (lettre 48SI)',
  titre: 'Lettre 48SI reçue ?',
  titreEmphasis: 'Voici la marche à suivre.',
  intro: "L'invalidation pour solde de points à zéro impose un parcours précis : restitution du permis, test psychotechnique, visite médicale, code (et parfois conduite). On vous explique tout.",
  qui: "Réception d'une lettre 48SI vous notifiant la perte totale des points et l'invalidation de votre permis de conduire.",
  duree: '3 à 6 mois',
  cout: '~150 à 800 €',
  etapes: [
    { titre: 'Restituez votre permis à la préfecture', description: "Dans les 10 jours suivant la réception de la 48SI. Le défaut de restitution est sanctionné (1 500 € d'amende, 3 ans de prison)." },
    { titre: 'Respectez le délai d\'interdiction', description: "6 mois minimum si vous avez votre permis depuis plus de 3 ans, 1 an si vous étiez en permis probatoire. Aucune démarche possible avant la fin de ce délai." },
    { titre: 'Passez le test psychotechnique', description: "Test obligatoire avec un psychologue agréé AACC, dans les 9 mois précédant votre nouvelle demande. ~45 min, résultat le jour même, 80 à 120 €." },
    { titre: 'Visite médicale chez médecin agréé', description: "Avec le résultat du test, prenez RDV chez un médecin agréé. Aptitude évaluée, avis transmis directement à la préfecture. Coût : ~36 €." },
    { titre: 'Repassez le code de la route', description: "Si votre permis date de plus de 3 ans : code uniquement. Sinon : code + conduite. Code dans n'importe quel centre agréé (~30 €)." },
    { titre: 'Demande de nouveau permis via l\'ANTS', description: "Une fois tous les justificatifs réunis, dossier en ligne sur le site de l'ANTS. Délivrance du nouveau permis dans les semaines suivantes." },
  ],
  documents: [
    "Pièce d'identité en cours de validité",
    'Lettre 48SI reçue',
    'Justificatif de restitution du permis',
    'Avis favorable du médecin agréé',
    'Résultat favorable du test psychotechnique',
    'Code de la route (attestation de réussite)',
    'Justificatif de domicile de moins de 3 mois',
    "4 photos d'identité aux normes",
  ],
  questions: [
    { q: 'Suis-je obligé de repasser la conduite ?', a: "Cela dépend de l'ancienneté de votre permis. Permis de plus de 3 ans : seulement le code. Permis de moins de 3 ans (probatoire) : code + conduite. Cas particulier si vous repassez dans les 3 mois suivant la 48SI : seul le code peut suffire dans certains cas." },
    { q: 'Que se passe-t-il si je conduis pendant l\'invalidation ?', a: "Conduite sans permis : 15 000 € d'amende, 1 an de prison, immobilisation du véhicule. Risque d'aggravation pénale considérable. À éviter absolument." },
    { q: 'Le test psychotechnique est-il vraiment obligatoire ?', a: "Oui, dans 100 % des cas d'invalidation pour solde nul. C'est l'une des conditions imposées par l'article R. 226-1 du Code de la route. Aucun médecin agréé n'acceptera de vous recevoir sans ce document." },
    { q: 'Combien de points sur mon nouveau permis ?', a: "6 points pendant la période probatoire de 3 ans (ou 2 ans avec conduite accompagnée). Le permis devient à 12 points si aucune infraction n'est commise pendant cette période." },
  ],
};

export default function InvalidationPage() {
  return <DemarchePage data={data} />;
}
