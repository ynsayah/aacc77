import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { ArrowUpRight, Play, Lock, Sparkles, Infinity, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Entraînement gratuit au test psychotechnique du permis',
  description:
    'Familiarisez-vous avec les 6 épreuves du test psychotechnique avant le jour J. Accès illimité dès votre réservation, sans surcoût. Une exclusivité AACC.',
  alternates: { canonical: 'https://www.aacc77.fr/entrainement' },
  keywords: ['entraînement test psychotechnique', 'préparation test psychotechnique gratuit', 'simulateur test psychotechnique'],
};

const benefits = [
  { icon: Infinity, title: 'Accès illimité', body: 'Autant de sessions que nécessaire, jusqu\'à votre rendez-vous. Aucun compteur, aucune restriction.' },
  { icon: Clock, title: 'Disponible 24/7', body: 'Entraînez-vous quand vous voulez : le soir, le week-end, à votre rythme.' },
  { icon: Sparkles, title: 'Vrais exercices', body: 'Les 6 épreuves du test, dans leurs conditions réelles. Pas un jeu, un vrai simulateur.' },
];

export default function EntrainementPage() {
  return (
    <>
      <section className="pt-12 lg:pt-20 pb-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sage-100/40 blur-3xl rounded-full -translate-y-1/3" />
        <div className="container-custom relative">
          <Reveal>
            <p className="eyebrow eyebrow-sage mb-6">
              <span className="text-sage-600">●</span> Inclus gratuitement
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display font-light text-display-xl text-balance max-w-5xl">
              Préparez-vous,
              <br />
              <em className="text-sage-600">sans payer un centime de plus</em>.
            </h1>
          </Reveal>
          <Reveal delay={250}>
            <p className="text-ink/75 text-lg leading-relaxed max-w-2xl mt-8">
              Dès que vous réservez votre test, vous accédez immédiatement à notre plateforme
              d'entraînement complète. Sans surcoût, sans limite. Une exclusivité AACC.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Aperçu de la plateforme */}
      <section className="pb-20">
        <div className="container-custom">
          <Reveal>
            <div className="bg-ink rounded-3xl p-2 shadow-2xl shadow-ink/20 relative overflow-hidden">
              <div className="bg-cream rounded-2xl aspect-[16/9] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 grain-overlay opacity-30" />
                <div className="relative text-center px-8">
                  <div className="w-20 h-20 rounded-full bg-sage-600 mx-auto mb-6 flex items-center justify-center shadow-2xl shadow-sage-700/30">
                    <Play className="w-8 h-8 text-cream ml-1" fill="currentColor" />
                  </div>
                  <p className="font-display italic text-2xl lg:text-3xl text-ink/80">Aperçu de la plateforme</p>
                  <p className="text-ink/55 mt-3 text-sm">Disponible dès votre réservation</p>
                </div>

                {/* Faux éléments d'interface */}
                <div className="absolute top-6 left-6 flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-navy-500" />
                  <div className="w-3 h-3 rounded-full bg-navy-300" />
                  <div className="w-3 h-3 rounded-full bg-sage-400" />
                </div>
                <div className="absolute bottom-6 left-6 right-6 flex justify-between text-xs font-mono text-ink/40">
                  <span>aacc.fr/entrainement</span>
                  <span>● ENREGISTRÉ</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Bénéfices */}
      <section className="py-16 lg:py-24 bg-cream-50">
        <div className="container-custom">
          <Reveal>
            <p className="eyebrow eyebrow-sage mb-6">Trois engagements</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-display font-light text-display-md text-balance max-w-3xl mb-16">
              Pourquoi l'entraînement
              <em className="text-sage-600"> change tout</em>.
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 100}>
                <div className="bg-cream rounded-3xl border border-ink/8 p-10 h-full hover:border-sage-300 hover:shadow-lg transition-all group">
                  <div className="w-14 h-14 rounded-2xl bg-sage-100 flex items-center justify-center mb-8 group-hover:bg-sage-600 transition-colors">
                    <b.icon className="w-6 h-6 text-sage-700 group-hover:text-cream transition-colors" />
                  </div>
                  <h3 className="font-display text-2xl mb-3">{b.title}</h3>
                  <p className="text-ink/70 leading-relaxed">{b.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Comment ça marche */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="container-custom max-w-4xl">
          <Reveal>
            <p className="eyebrow eyebrow-sage mb-6">Mode d'emploi</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-display font-light text-display-md text-balance mb-12">
              Comment y accéder ?
            </h2>
          </Reveal>
          <div className="space-y-4">
            {[
              { n: '01', t: 'Réservez votre test', d: 'Choisissez votre psychologue, sélectionnez un créneau, payez en ligne en quelques minutes.' },
              { n: '02', t: 'Recevez vos accès par e-mail', d: 'Immédiatement après la réservation, vous recevez vos identifiants à la plateforme d\'entraînement.' },
              { n: '03', t: 'Entraînez-vous comme vous voulez', d: 'Connectez-vous quand vous le souhaitez, autant de fois que nécessaire, jusqu\'à votre rendez-vous.' },
              { n: '04', t: 'Arrivez serein au test', d: 'Vous connaissez les exercices, vous savez à quoi vous attendre. La performance suit naturellement.' },
            ].map((s, i) => (
              <Reveal key={s.n} delay={i * 80}>
                <div className="flex gap-6 bg-cream-50 rounded-2xl p-6 border border-ink/8">
                  <span className="font-display italic text-4xl text-sage-600 leading-none shrink-0">{s.n}</span>
                  <div>
                    <h3 className="font-display text-xl mb-2">{s.t}</h3>
                    <p className="text-ink/70 leading-relaxed">{s.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-sage-600 text-cream">
        <div className="container-custom max-w-3xl text-center">
          <Reveal>
            <h2 className="font-display font-light text-display-md text-balance mb-8">
              Prêt à commencer ?
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <Link href="/psychologues" className="bg-amber-500 hover:bg-amber-400 text-ink rounded-full px-8 py-5 font-medium transition-all hover:shadow-2xl inline-flex items-center gap-2">
              Réserver et accéder à l'entraînement
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
