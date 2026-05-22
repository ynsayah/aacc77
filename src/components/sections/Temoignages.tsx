'use client';

import Reveal from '../Reveal';
import { Star, Quote } from 'lucide-react';
import { avis, statsAvis } from '@/data/avis';

export default function Temoignages() {
  return (
    <section className="py-24 lg:py-32 bg-cream relative overflow-hidden">
      <div className="container-custom">
        <div className="grid lg:grid-cols-12 gap-8 mb-16 items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow mb-6">Ils témoignent</p>
            <h2 className="font-display font-light text-display-lg text-balance">
              Ce que disent les candidats
              <em className="text-navy-600"> que nous avons accompagnés</em>.
            </h2>
          </Reveal>
          <Reveal delay={150} className="lg:col-span-4 lg:col-start-9">
            <div className="flex items-center gap-4">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <div>
                <p className="font-display text-2xl leading-none">{statsAvis.moyenne} / 5</p>
                <p className="text-ink/60 text-sm mt-1">{statsAvis.total.toLocaleString('fr-FR')} avis vérifiés</p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {avis.slice(0, 6).map((t, i) => (
            <Reveal key={t.nom} delay={i * 80}>
              <figure className="bg-cream-50 border border-ink/8 rounded-3xl p-8 h-full hover:border-navy-300 hover:shadow-lg transition-all">
                <Quote className="w-8 h-8 text-amber-300 mb-5" />
                <blockquote className="font-display italic text-lg leading-snug mb-6 text-balance">
                  « {t.body} »
                </blockquote>
                <figcaption className="flex items-end justify-between pt-6 border-t border-ink/8">
                  <div>
                    <p className="font-medium text-sm">{t.nom}</p>
                    <p className="text-xs text-ink/55 mt-0.5">{t.ville}</p>
                    {t.contexte && (
                      <p className="text-xs text-navy-700 mt-2 font-mono uppercase tracking-wide">
                        {t.contexte}
                      </p>
                    )}
                  </div>
                  <div className="flex">
                    {Array.from({ length: t.rating }).map((_, k) => (
                      <Star key={k} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
