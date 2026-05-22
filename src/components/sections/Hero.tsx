'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Search, MapPin, ArrowUpRight, Star, ShieldCheck, Phone } from 'lucide-react';
import Reveal from '../Reveal';

export default function Hero() {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/psychologues?q=${encodeURIComponent(q)}` : '/psychologues');
  };

  return (
    <section className="relative pt-12 lg:pt-20 pb-24 lg:pb-32 overflow-hidden">
      {/* Décoration de fond — halos aux couleurs du logo */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-amber-100/50 blur-3xl rounded-full -translate-y-1/3 translate-x-1/4 animate-pulse-soft" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-sage-100/40 blur-3xl rounded-full translate-y-1/2" />
      </div>

      <div className="container-custom">
        <Reveal>
          <p className="eyebrow mb-8">
            <span className="text-navy-600">●</span>
            Association loi 1901 — depuis 2009
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8 items-end mb-12 lg:mb-16">
          <Reveal className="lg:col-span-9">
            <h1 className="font-display font-light text-display-xl text-balance text-ink leading-[0.95]">
              Récupérez votre permis,
              <br />
              <em className="text-navy-600">sans usine, sans pression</em>.
            </h1>
          </Reveal>

          <Reveal delay={200} className="lg:col-span-3 lg:pb-2">
            <p className="text-ink/75 leading-relaxed text-lg max-w-xs">
              Tests psychotechniques agréés par des psychologues diplômés d'État, partout en France.
              <strong className="text-ink"> Tarifs transparents. Entraînement gratuit inclus.</strong>
            </p>
          </Reveal>
        </div>

        {/* Moteur de recherche central */}
        <Reveal delay={400}>
          <div className="bg-cream rounded-3xl border border-ink/10 shadow-2xl shadow-navy-900/5 p-2">
            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2">
              <div className="flex-1 flex items-center gap-3 px-5 py-4">
                <MapPin className="w-5 h-5 text-navy-600 shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ville, code postal ou département (ex : Lyon, 75001, 13...)"
                  className="bg-transparent flex-1 outline-none placeholder:text-ink/40 text-ink text-base"
                  aria-label="Rechercher un centre"
                />
              </div>
              <button
                type="submit"
                className="bg-amber-500 hover:bg-amber-400 text-ink rounded-2xl px-8 py-4 font-medium transition-all hover:shadow-lg hover:shadow-amber-500/30 inline-flex items-center justify-center gap-2"
              >
                <Search className="w-4 h-4" />
                Trouver mon centre
              </button>
            </form>
          </div>
        </Reveal>

        {/* Trust badges */}
        <Reveal delay={600}>
          <div className="mt-10 grid sm:grid-cols-4 gap-6">
            <div className="flex items-center gap-3">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <div>
                <p className="font-display text-lg leading-none">4,9 / 5</p>
                <p className="text-xs text-ink/60 mt-1">8 247+ avis vérifiés</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-navy-100 flex items-center justify-center shrink-0">
                <span className="text-navy-700 font-display text-sm font-medium">99%</span>
              </div>
              <div>
                <p className="font-display text-lg leading-none">de réussite</p>
                <p className="text-xs text-ink/60 mt-1">au premier passage</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-sage-100 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-sage-700" />
              </div>
              <div>
                <p className="font-display text-lg leading-none">ADELI</p>
                <p className="text-xs text-ink/60 mt-1">100% des psychologues</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-ink/5 flex items-center justify-center shrink-0">
                <span className="text-ink font-display text-sm font-medium">95</span>
              </div>
              <div>
                <p className="font-display text-lg leading-none">Départements</p>
                <p className="text-xs text-ink/60 mt-1">500+ psychologues</p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Raccourcis villes */}
        <Reveal delay={800}>
          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3">
            <span className="text-ink/50 uppercase tracking-wider text-xs">Accès rapide</span>
            {[
              { l: 'Paris', h: '/villes/paris' },
              { l: 'Lyon', h: '/villes/lyon' },
              { l: 'Marseille', h: '/villes/marseille' },
              { l: 'Toulouse', h: '/villes/toulouse' },
              { l: 'Bordeaux', h: '/villes/bordeaux' },
              { l: 'Lille', h: '/villes/lille' },
            ].map((item) => (
              <Link
                key={item.h}
                href={item.h}
                className="text-ink/80 hover:text-navy-700 transition-colors inline-flex items-center gap-1.5 text-sm group"
              >
                <span className="text-navy-600">→</span>
                {item.l}
              </Link>
            ))}
            <Link
              href="/departements"
              className="text-navy-700 hover:text-navy-900 transition-colors inline-flex items-center gap-1 text-sm font-medium"
            >
              Tous les départements
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
