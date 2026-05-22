'use client';

import Link from 'next/link';
import Reveal from '../Reveal';
import { ArrowUpRight, AlertTriangle, FileX, Ban } from 'lucide-react';

const cases = [
  {
    icon: AlertTriangle,
    eyebrow: 'Cas 1',
    title: 'Suspension',
    body: 'Permis suspendu pour 6 mois ou plus (alcool, vitesse, stupéfiants…). Le test est obligatoire pour récupérer le droit de conduire.',
    href: '/demarches/suspension',
    accent: 'ember',
  },
  {
    icon: FileX,
    eyebrow: 'Cas 2',
    title: 'Annulation',
    body: 'Annulation judiciaire suite à infraction grave. Vous devez repasser le code et la conduite, après tests psychotechniques et visite médicale.',
    href: '/demarches/annulation',
    accent: 'ink',
  },
  {
    icon: Ban,
    eyebrow: 'Cas 3',
    title: 'Invalidation (48SI)',
    body: 'Solde de points à zéro, lettre 48SI reçue. Pour récupérer votre permis, vous devez passer le test psychotechnique sous 9 mois.',
    href: '/demarches/invalidation',
    accent: 'sage',
  },
];

export default function Demarches() {
  return (
    <section className="py-24 lg:py-32 bg-cream-50 border-y border-ink/8">
      <div className="container-custom">
        <div className="grid lg:grid-cols-12 gap-8 mb-16">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow mb-6">Votre situation</p>
            <h2 className="font-display font-light text-display-lg text-balance">
              Quel est votre cas ?
              <br />
              <em className="text-navy-600">On vous oriente.</em>
            </h2>
          </Reveal>
          <Reveal delay={150} className="lg:col-span-4 lg:col-start-9">
            <p className="text-ink/70 text-lg leading-relaxed">
              Trois situations principales nécessitent un test psychotechnique.
              Identifiez la vôtre — nous expliquons clairement ce qui vous attend.
            </p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {cases.map((c, i) => {
            const colors = {
              ember: 'group-hover:bg-navy-600',
              ink: 'group-hover:bg-ink',
              sage: 'group-hover:bg-sage-600',
            };
            return (
              <Reveal key={c.title} delay={i * 120}>
                <Link
                  href={c.href}
                  className="group block bg-cream rounded-3xl border border-ink/10 p-10 h-full hover:shadow-2xl hover:shadow-navy-900/5 transition-all duration-500 relative overflow-hidden"
                >
                  <div className="flex items-start justify-between mb-12">
                    <p className="text-xs uppercase tracking-[0.2em] text-ink/50 font-mono">
                      {c.eyebrow}
                    </p>
                    <div className={`w-12 h-12 rounded-full bg-ink/5 flex items-center justify-center transition-all ${colors[c.accent as keyof typeof colors]} group-hover:text-cream`}>
                      <c.icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="font-display text-3xl mb-4 text-balance">{c.title}</h3>
                  <p className="text-ink/70 leading-relaxed text-sm mb-8">{c.body}</p>
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-ink group-hover:text-navy-700 transition-colors">
                    En savoir plus
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
