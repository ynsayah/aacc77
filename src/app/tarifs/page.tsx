import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { ArrowUpRight, Check, X } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Tarifs des tests psychotechniques — à partir de 80 €',
  description:
    'Tarifs transparents pour le test psychotechnique du permis : 80 à 120 € selon le département. Aucun frais caché. Entraînement gratuit inclus. Une partie reversée à la sécurité routière.',
  alternates: { canonical: 'https://www.aacc77.fr/tarifs' },
  keywords: ['prix test psychotechnique', 'tarif test psychotechnique permis', 'combien coûte test psychotechnique'],
};

const included = [
  'Test psychotechnique complet (~45 min)',
  'Entretien individuel avec un psychologue agréé ADELI',
  'Document officiel remis le jour même',
  'Validité 6 mois',
  'Plateforme d\'entraînement en ligne illimitée',
  'Annulation gratuite jusqu\'à 48h avant',
  'Support téléphone et e-mail réactif',
];

const notIncluded = [
  'Visite médicale chez médecin agréé (~36 €)',
  'Examens préfecture (gratuits ou variables)',
  'Repassage du code de la route si annulation',
];

export default function TarifsPage() {
  return (
    <>
      <section className="pt-12 lg:pt-20 pb-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-100/40 blur-3xl rounded-full -translate-y-1/3" />
        <div className="container-custom relative">
          <Reveal>
            <p className="eyebrow mb-6">Tarifs</p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display font-light text-display-xl text-balance max-w-5xl">
              Un prix juste,
              <br />
              <em className="text-navy-600">sans frais cachés</em>.
            </h1>
          </Reveal>
          <Reveal delay={250}>
            <p className="text-ink/75 text-lg leading-relaxed max-w-2xl mt-8">
              Le prix dépend du département et du psychologue. Aucun supplément, aucune
              surfacturation. Tous les tarifs sont visibles avant la prise de rendez-vous.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Prix */}
      <section className="pb-16 lg:pb-24">
        <div className="container-custom">
          <Reveal>
            <div className="bg-ink text-cream rounded-3xl p-10 lg:p-16 relative overflow-hidden">
              <div className="absolute inset-0 grain-overlay opacity-50 pointer-events-none" />
              <div className="relative grid lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-5">
                  <p className="eyebrow eyebrow-light text-cream/50 mb-6">À partir de</p>
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-[8rem] lg:text-[10rem] leading-none text-amber-400 number-display">80</span>
                    <span className="font-display text-5xl text-cream/80">€</span>
                  </div>
                  <p className="text-cream/70 mt-4 text-sm">Test complet, document officiel, entraînement inclus.</p>
                </div>

                <div className="lg:col-span-7 space-y-6">
                  <div className="grid grid-cols-3 gap-px bg-cream/10 rounded-2xl overflow-hidden">
                    {[
                      { label: 'Zones rurales', prix: '80–95 €' },
                      { label: 'Villes moyennes', prix: '90–110 €' },
                      { label: 'Grandes métropoles', prix: '95–120 €' },
                    ].map((z) => (
                      <div key={z.label} className="bg-ink/95 px-5 py-6 text-center">
                        <p className="font-display text-2xl text-cream">{z.prix}</p>
                        <p className="text-xs text-cream/60 mt-2 uppercase tracking-wider">{z.label}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-cream/65 text-sm leading-relaxed">
                    Le tarif final est celui affiché sur la fiche du psychologue, avant la réservation.
                    Aucune surprise au moment du paiement.
                  </p>
                  <Link href="/psychologues" className="btn-ember">
                    Voir les tarifs près de chez moi
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Inclus / Non inclus */}
      <section className="py-16 lg:py-24 bg-cream-50">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            <Reveal>
              <div className="bg-cream rounded-3xl border border-navy-200 p-10">
                <p className="eyebrow mb-6">Inclus dans le prix</p>
                <h2 className="font-display text-3xl mb-8">Ce que vous obtenez</h2>
                <ul className="space-y-4">
                  {included.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-navy-100 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5 text-navy-700" />
                      </div>
                      <span className="text-ink/85 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="bg-cream rounded-3xl border border-ink/10 p-10">
                <p className="eyebrow mb-6">Non inclus (à prévoir séparément)</p>
                <h2 className="font-display text-3xl mb-8">Autres démarches</h2>
                <ul className="space-y-4">
                  {notIncluded.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-ink/5 flex items-center justify-center shrink-0 mt-0.5">
                        <X className="w-3.5 h-3.5 text-ink/40" />
                      </div>
                      <span className="text-ink/65 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-ink/55 mt-6 leading-relaxed">
                  Ces frais sont indépendants d'AACC et payés directement aux institutions
                  ou professionnels concernés.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Engagement transparence */}
      <section className="py-20 bg-cream">
        <div className="container-custom max-w-3xl text-center">
          <Reveal>
            <p className="eyebrow mb-6 justify-center">Notre engagement</p>
          </Reveal>
          <Reveal delay={100}>
            <p className="font-display italic text-2xl lg:text-3xl text-balance leading-relaxed text-ink">
              « Pas de "réduction" cachée qui n'arrive jamais.
              Pas de frais "dossier" inventés au paiement.
              Pas de relance commerciale.
              Le prix annoncé est le prix payé. »
            </p>
          </Reveal>
          <Reveal delay={250}>
            <p className="text-ink/60 mt-6 text-sm">— Charte qualité AACC, signée par tous les psychologues partenaires</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
