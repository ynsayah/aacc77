'use client';

import { useState } from 'react';
import Link from 'next/link';
import Reveal from '../Reveal';
import { Plus, Minus, ArrowUpRight } from 'lucide-react';

const faqs = [
  { q: 'Combien coûte le test psychotechnique ?', a: 'Le tarif varie de 80 à 120 € selon le département et le psychologue. Le prix affiché est le prix final, sans frais cachés. Tous les tarifs sont visibles avant la réservation.' },
  { q: 'Combien de temps dure le test ?', a: 'Environ 40 à 45 minutes : un entretien individuel avec le psychologue (10–15 min), puis les épreuves sur ordinateur. Le résultat vous est remis à la fin du rendez-vous.' },
  { q: 'Quelle est la durée de validité du résultat ?', a: 'Le résultat du test psychotechnique est valable 6 mois à compter de la date de passation. Vous devez achever vos démarches préfecture dans ce délai.' },
  { q: 'L\'entraînement gratuit est-il vraiment inclus ?', a: 'Oui, sans condition. Dès votre réservation, vous accédez à notre plateforme d\'entraînement complète. Familiarisez-vous avec les 6 épreuves autant de fois que vous le souhaitez, jusqu\'au jour du test.' },
  { q: 'Peut-on rater le test ?', a: 'Le taux de réussite est de 99 % dans notre réseau. En cas d\'échec, une contre-visite peut être proposée. L\'entraînement gratuit aide précisément à éviter ce scénario.' },
];

export default function FAQHome() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-24 lg:py-32 bg-cream-50">
      <div className="container-custom">
        <div className="grid lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow mb-6">Questions fréquentes</p>
            <h2 className="font-display font-light text-display-md text-balance leading-tight mb-8">
              Les réponses
              <em className="text-navy-600"> qui rassurent</em>.
            </h2>
            <p className="text-ink/70 leading-relaxed mb-8">
              Vous trouverez ici les questions le plus souvent posées avant un test.
              Une réponse manque ? Notre équipe est joignable.
            </p>
            <Link href="/faq" className="inline-flex items-center gap-2 font-medium text-navy-700 hover:text-navy-900 transition-colors group">
              Toutes les questions
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>

          <div className="lg:col-span-7">
            <div className="space-y-3">
              {faqs.map((f, i) => (
                <Reveal key={f.q} delay={i * 60}>
                  <details
                    className="bg-cream rounded-2xl border border-ink/8 hover:border-ink/15 transition-colors overflow-hidden group"
                    open={open === i}
                  >
                    <summary
                      onClick={(e) => { e.preventDefault(); setOpen(open === i ? null : i); }}
                      className="cursor-pointer list-none p-6 flex items-start justify-between gap-4 hover:bg-navy-50/40 transition-colors"
                    >
                      <h3 className="font-display text-lg lg:text-xl text-balance leading-snug pr-4">{f.q}</h3>
                      <span className="shrink-0 mt-1 w-8 h-8 rounded-full border border-ink/15 flex items-center justify-center group-open:bg-ink group-open:text-cream group-open:border-ink transition-colors">
                        {open === i ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </summary>
                    <div className="px-6 pb-6 text-ink/75 leading-relaxed border-t border-ink/8 pt-6">{f.a}</div>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
