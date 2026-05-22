import type { Metadata } from 'next';
import DemarchePage from '@/components/DemarchePage';

export const metadata: Metadata = {
  title: 'Visite médicale du permis : déroulement et démarches',
  description:
    "La visite médicale du permis suit le test psychotechnique. Médecin agréé ou commission médicale : démarches, coût (~36 €), documents et conseils.",
  alternates: { canonical: 'https://www.aacc77.fr/demarches/visite-medicale' },
  keywords: ['visite médicale permis', 'médecin agréé permis', 'commission médicale permis', 'visite médicale après suspension'],
};

const data = {
  eyebrow: 'Visite médicale',
  titre: 'La visite médicale,',
  titreEmphasis: 'étape suivant le test.',
  intro: "Une fois le test psychotechnique passé, la visite médicale chez un médecin agréé (ou en commission) évalue votre aptitude médicale à reprendre le volant. Étape rapide mais incontournable.",
  qui: "Toute personne ayant passé un test psychotechnique dans le cadre d'une récupération de permis (suspension, annulation, invalidation).",
  duree: '1 à 2 semaines',
  cout: '~36 € (médecin agréé)',
  etapes: [
    { titre: 'Trouvez un médecin agréé', description: "Liste disponible sur le site de votre préfecture. Si votre suspension/annulation est liée à l'alcool ou aux stupéfiants, vous devrez peut-être passer en commission médicale départementale." },
    { titre: 'Prenez rendez-vous', description: "Comptez 1 à 3 semaines de délai en moyenne. Le médecin examinera votre dossier, votre état de santé général, et votre aptitude à conduire." },
    { titre: 'Préparez vos documents', description: "Résultat de test psychotechnique récent (<6 mois), pièce d'identité, formulaire Cerfa 14880, vos antécédents médicaux pertinents, analyses récentes si demandées." },
    { titre: 'Passez la visite (~20 min)', description: "Examen général : vue, audition, réflexes, questionnaire de santé. Selon le motif de votre perte de permis, analyses complémentaires (sang, urine) peuvent être exigées." },
    { titre: 'Avis transmis à la préfecture', description: "Le médecin transmet directement son avis (favorable, défavorable, ou favorable avec restrictions) à la préfecture. Vous recevez une copie." },
  ],
  documents: [
    "Pièce d'identité en cours de validité",
    'Résultat du test psychotechnique (moins de 6 mois)',
    'Formulaire Cerfa 14880*02 complété',
    'Lettre 48SI ou arrêté de suspension',
    'Photo d\'identité aux normes',
    'Analyses biologiques récentes (si infraction alcool/stupéfiants)',
    'Tout document médical pertinent',
  ],
  questions: [
    { q: 'Quelle est la différence entre médecin agréé et commission médicale ?', a: "Le médecin agréé est un praticien individuel autorisé par la préfecture. La commission médicale est un collège de 2 médecins, obligatoire pour certains cas (alcool, stupéfiants, certaines pathologies). Plus coûteuse (~50 €) et délai plus long." },
    { q: 'Combien coûte la visite ?', a: "36 € chez un médecin agréé (tarif réglementé). 50 € en commission médicale. Ces tarifs ne sont pas remboursés par l'Assurance Maladie." },
    { q: 'Quelle est la durée de validité de l\'avis ?', a: "L'avis médical est généralement valable 2 ans pour les permis B, mais peut être renouvelable plus tôt selon votre état de santé. La préfecture peut exiger une visite plus fréquente." },
    { q: 'Que faire si je suis déclaré inapte ?', a: "Vous pouvez saisir la commission médicale d'appel de votre département dans les 2 mois suivant la décision. Un second avis sera rendu, plus difficile à contester ensuite." },
  ],
};

export default function VisiteMedicalePage() {
  return <DemarchePage data={data} />;
}
