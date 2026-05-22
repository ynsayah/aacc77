import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Trouver un psychologue agréé pour test psychotechnique',
  description:
    "Annuaire complet de psychologues diplômés d'État partout en France pour votre test psychotechnique du permis. Avis vérifiés, tarifs transparents, prise de rendez-vous directe.",
  alternates: { canonical: 'https://www.aacc77.fr/psychologues' },
  openGraph: {
    title: 'Trouver un psychologue agréé — AACC',
    description: "Plus de 500 psychologues partout en France pour votre test psychotechnique du permis.",
    url: 'https://www.aacc77.fr/psychologues',
    type: 'website',
  },
};

export default function PsychologuesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
