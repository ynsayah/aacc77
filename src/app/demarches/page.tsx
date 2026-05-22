import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { ArrowUpRight, AlertTriangle, FileX, Ban, Stethoscope } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Démarches pour récupérer son permis de conduire',
  description:
    'Suspension, annulation, invalidation, visite médicale : toutes les démarches pour récupérer votre permis expliquées clairement, étape par étape.',
  alternates: { canonical: 'https://www.aacc77.fr/demarches' },
};

const demarches = [
  { icon: AlertTriangle, title: 'Suspension', subtitle: 'Permis suspendu 6 mois ou plus', href: '/demarches/suspension', desc: 'Alcool, vitesse, stupéfiants… Le test psychotechnique est obligatoire pour récupérer le droit de conduire.' },
  { icon: FileX, title: 'Annulation', subtitle: 'Décision judiciaire', href: '/demarches/annulation', desc: 'Annulation prononcée par un tribunal. Vous devez repasser code + conduite après tests et visite médicale.' },
  { icon: Ban, title: 'Invalidation', subtitle: 'Lettre 48SI', href: '/demarches/invalidation', desc: 'Solde de points à zéro. Le test psychotechnique doit être passé avant de redéposer un dossier.' },
  { icon: Stethoscope, title: 'Visite médicale', subtitle: 'Après le test psychotechnique', href: '/demarches/visite-medicale', desc: 'Médecin agréé ou commission médicale : étape obligatoire après le test, avant la préfecture.' },
];

export default function DemarchesIndexPage() {
  return (
    <>
      <section className="pt-12 lg:pt-20 pb-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-100/40 blur-3xl rounded-full -translate-y-1/3" />
        <div className="container-custom relative">
          <Reveal>
            <p className="eyebrow mb-6">Les démarches</p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display font-light text-display-xl text-balance max-w-5xl">
              Toutes vos démarches,
              <br />
              <em className="text-navy-600">expliquées sans jargon</em>.
            </h1>
          </Reveal>
          <Reveal delay={250}>
            <p className="text-ink/75 text-lg leading-relaxed max-w-2xl mt-8">
              Quatre situations principales nécessitent un test psychotechnique.
              Cliquez sur la vôtre pour découvrir le parcours complet.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-24 lg:pb-32">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-5">
            {demarches.map((d, i) => (
              <Reveal key={d.href} delay={i * 100}>
                <Link href={d.href} className="group block bg-cream-50 rounded-3xl border border-ink/10 p-10 hover:bg-cream hover:border-navy-300 hover:shadow-xl transition-all duration-500 h-full">
                  <div className="flex items-start justify-between mb-10">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-navy-700 font-mono mb-2">
                        {d.subtitle}
                      </p>
                      <h2 className="font-display text-4xl">{d.title}</h2>
                    </div>
                    <div className="w-14 h-14 rounded-2xl bg-navy-50 border border-navy-100 flex items-center justify-center group-hover:bg-navy-600 transition-colors">
                      <d.icon className="w-6 h-6 text-navy-700 group-hover:text-cream transition-colors" />
                    </div>
                  </div>
                  <p className="text-ink/70 leading-relaxed mb-8">{d.desc}</p>
                  <span className="inline-flex items-center gap-2 text-ink font-medium group-hover:text-navy-700 transition-colors">
                    Voir le parcours complet
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
