'use client';

import Reveal from '../Reveal';
import { Check, X, Minus } from 'lucide-react';

const rows = [
  { feature: 'Statut juridique', aacc: 'Association loi 1901', autres: 'Société commerciale' },
  { feature: 'Prix annoncé', aacc: 'Prix final affiché', autres: '"Réductions" cachées' },
  { feature: 'Entraînement gratuit', aacc: 'Inclus, illimité', autres: 'Parfois inclus, parfois payant' },
  { feature: 'Psychologues ADELI', aacc: '100% vérifiés', autres: 'Variable selon le centre' },
  { feature: 'Reversement à la sécurité routière', aacc: 'Oui, prévu aux statuts', autres: 'Non' },
  { feature: 'Disponibilité téléphone', aacc: '5j/7, vrais humains', autres: 'Souvent par e-mail uniquement' },
  { feature: 'Annulation gratuite', aacc: 'Jusqu\'à 48h avant', autres: 'Variable' },
  { feature: 'Document remis', aacc: 'Le jour même', autres: 'Souvent J+1 à J+3' },
];

export default function Comparatif() {
  return (
    <section className="py-24 lg:py-32 bg-ink text-cream relative overflow-hidden">
      <div className="absolute inset-0 grain-overlay pointer-events-none" />
      <div className="container-custom relative">
        <div className="grid lg:grid-cols-12 gap-8 mb-16">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow eyebrow-light text-cream/50 mb-6">Le comparatif</p>
            <h2 className="font-display font-light text-display-lg text-balance">
              AACC, ce qui change
              <em className="text-amber-400"> vraiment</em>.
            </h2>
          </Reveal>
          <Reveal delay={150} className="lg:col-span-4 lg:col-start-9">
            <p className="text-cream/75 text-lg leading-relaxed">
              Sans concurrent nommé, mais sans détour. Voici ce que vous obtenez chez nous
              que vous n'obtiendrez pas (toujours) ailleurs.
            </p>
          </Reveal>
        </div>

        <Reveal delay={300}>
          <div className="bg-cream/5 backdrop-blur-sm border border-cream/10 rounded-3xl overflow-hidden">
            {/* Header */}
            <div className="grid grid-cols-12 px-6 py-5 border-b border-cream/10 text-xs uppercase tracking-wider text-cream/50 font-mono">
              <div className="col-span-6 sm:col-span-5">Critère</div>
              <div className="col-span-3 sm:col-span-4 text-amber-400">AACC</div>
              <div className="col-span-3 hidden sm:block">Plateformes commerciales</div>
              <div className="col-span-3 sm:hidden text-right">Autres</div>
            </div>

            {/* Lignes */}
            {rows.map((r, i) => (
              <div
                key={r.feature}
                className={`grid grid-cols-12 px-6 py-5 items-start ${i !== rows.length - 1 ? 'border-b border-cream/10' : ''} hover:bg-cream/[0.02] transition-colors`}
              >
                <div className="col-span-6 sm:col-span-5 text-cream/90 text-sm">{r.feature}</div>
                <div className="col-span-3 sm:col-span-4 flex items-start gap-2">
                  <Check className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                  <span className="text-cream font-medium text-sm">{r.aacc}</span>
                </div>
                <div className="col-span-3 flex items-start gap-2">
                  <Minus className="w-4 h-4 text-cream/30 mt-0.5 shrink-0" />
                  <span className="text-cream/50 text-sm">{r.autres}</span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={500}>
          <p className="text-cream/40 text-xs mt-6 max-w-2xl">
            Comparaison établie sur la base d'études marché publiques et avis utilisateurs sur Trustpilot.
            Pas de dénigrement nominatif — chacun est libre de vérifier.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
