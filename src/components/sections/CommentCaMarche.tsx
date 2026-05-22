'use client';

import Reveal from '../Reveal';
import { Search, Calendar, GraduationCap, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const steps = [
  {
    icon: Search,
    n: '01',
    title: 'Trouvez votre centre',
    body: 'Saisissez votre ville ou code postal. Comparez les psychologues près de chez vous : avis, tarifs, spécialités, langues parlées.',
    duration: '~1 minute',
  },
  {
    icon: Calendar,
    n: '02',
    title: 'Réservez votre créneau',
    body: 'Choisissez un créneau qui vous convient — soir, samedi, en semaine. Confirmation immédiate par e-mail et SMS.',
    duration: '~2 minutes',
  },
  {
    icon: GraduationCap,
    n: '03',
    title: 'Entraînez-vous gratuitement',
    body: 'Accès immédiat à notre module d\'entraînement en ligne. Familiarisez-vous avec les 6 épreuves, sans limite.',
    duration: 'Jusqu\'au jour J',
  },
  {
    icon: CheckCircle2,
    n: '04',
    title: 'Passez le test, repartez avec votre résultat',
    body: 'Entretien individuel puis épreuves sur ordinateur (~45 min). Document officiel remis le jour même, valable 6 mois.',
    duration: '~45 minutes',
  },
];

export default function CommentCaMarche() {
  return (
    <section className="py-24 lg:py-32 bg-cream">
      <div className="container-custom">
        <div className="grid lg:grid-cols-12 gap-8 mb-20">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow mb-6">En quatre étapes</p>
            <h2 className="font-display font-light text-display-lg text-balance">
              Récupérer son permis,
              <em className="text-navy-600"> sans jargon, sans angoisse</em>.
            </h2>
          </Reveal>
          <Reveal delay={150} className="lg:col-span-4 lg:col-start-9">
            <p className="text-ink/70 text-lg leading-relaxed">
              Du premier clic au résultat en main : nous avons supprimé chaque obstacle inutile.
              Pour vous concentrer sur ce qui compte vraiment — réussir.
            </p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-ink/10">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 100}>
              <div className="bg-cream p-8 lg:p-10 h-full hover:bg-navy-50/40 transition-colors duration-500 group">
                <div className="flex items-start justify-between mb-12">
                  <p className="font-display italic text-5xl text-navy-600">{s.n}</p>
                  <div className="w-12 h-12 rounded-full border border-ink/15 flex items-center justify-center group-hover:bg-ink group-hover:text-cream transition-colors">
                    <s.icon className="w-5 h-5" />
                  </div>
                </div>
                <h3 className="font-display text-xl lg:text-2xl mb-3 text-balance leading-tight">
                  {s.title}
                </h3>
                <p className="text-ink/70 leading-relaxed text-sm mb-6">{s.body}</p>
                <p className="text-xs uppercase tracking-wider text-ink/40 font-mono pt-4 border-t border-ink/10">
                  {s.duration}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={500}>
          <div className="mt-16 flex justify-center">
            <Link href="/psychologues" className="btn-ember">
              Commencer maintenant
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
