'use client';

import { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, X } from 'lucide-react';
import Reveal from '@/components/Reveal';
import PsychologueCard from '@/components/PsychologueCard';
import { psychologues } from '@/data/psychologues';

function PsychologuesContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState<'rating' | 'price-asc' | 'price-desc' | 'reviews'>('rating');
  const [maxPrice, setMaxPrice] = useState(120);

  const filtered = useMemo(() => {
    let list = [...psychologues];
    const q = query.toLowerCase().trim();
    if (q) {
      list = list.filter(
        (p) =>
          p.ville.toLowerCase().includes(q) ||
          p.nom.toLowerCase().includes(q) ||
          p.prenom.toLowerCase().includes(q) ||
          p.codePostal.startsWith(q) ||
          p.departement === q
      );
    }
    list = list.filter((p) => p.prix <= maxPrice);
    if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
    if (sortBy === 'price-asc') list.sort((a, b) => a.prix - b.prix);
    if (sortBy === 'price-desc') list.sort((a, b) => b.prix - a.prix);
    if (sortBy === 'reviews') list.sort((a, b) => b.reviews - a.reviews);
    return list;
  }, [query, sortBy, maxPrice]);

  return (
    <>
      <section className="pt-12 pb-12 lg:pt-16 lg:pb-16 bg-cream relative">
        <div className="container-custom">
          <Reveal>
            <p className="eyebrow mb-4">Annuaire des psychologues agréés</p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display font-light text-display-lg text-balance max-w-4xl mb-8">
              {filtered.length} psychologue{filtered.length > 1 ? 's' : ''}
              <em className="text-navy-600"> à votre service</em>.
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <div className="bg-cream-50 border border-ink/10 rounded-2xl p-2 flex items-center gap-2 max-w-3xl">
              <div className="flex items-center gap-3 flex-1 px-4 py-3">
                <Search className="w-5 h-5 text-navy-600 shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ville, code postal ou département…"
                  className="bg-transparent flex-1 outline-none placeholder:text-ink/40"
                  aria-label="Rechercher un centre"
                />
                {query && (
                  <button onClick={() => setQuery('')} aria-label="Effacer">
                    <X className="w-4 h-4 text-ink/40 hover:text-ink" />
                  </button>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-12 bg-cream-50 min-h-[60vh]">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-10">
            <aside className="lg:col-span-3">
              <div className="sticky top-32 space-y-8 bg-cream rounded-2xl border border-ink/8 p-6">
                <div>
                  <p className="eyebrow mb-3">Trier par</p>
                  <div className="space-y-2">
                    {[
                      { v: 'rating', l: 'Mieux notés' },
                      { v: 'reviews', l: 'Plus d\'avis' },
                      { v: 'price-asc', l: 'Prix croissant' },
                      { v: 'price-desc', l: 'Prix décroissant' },
                    ].map((o) => (
                      <label key={o.v} className="flex items-center gap-3 cursor-pointer text-sm py-1">
                        <input
                          type="radio"
                          name="sort"
                          value={o.v}
                          checked={sortBy === o.v}
                          onChange={() => setSortBy(o.v as typeof sortBy)}
                          className="accent-navy-600"
                        />
                        <span>{o.l}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="eyebrow mb-3">Prix maximum</p>
                  <p className="text-2xl font-display mb-2">{maxPrice} €</p>
                  <input
                    type="range"
                    min="80"
                    max="120"
                    step="5"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                    className="w-full accent-navy-600"
                    aria-label="Prix maximum"
                  />
                  <div className="flex justify-between text-xs text-ink/50 mt-1">
                    <span>80 €</span>
                    <span>120 €</span>
                  </div>
                </div>

                <div className="pt-6 border-t border-ink/8">
                  <p className="eyebrow mb-3">Besoin d'aide ?</p>
                  <p className="text-sm text-ink/70 leading-relaxed mb-3">
                    Notre équipe vous oriente vers le bon centre.
                  </p>
                  <a href="tel:0950076029" className="inline-flex items-center gap-2 text-navy-700 hover:text-navy-900 font-medium text-sm">
                    09 50 07 60 29
                  </a>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-9">
              {filtered.length === 0 ? (
                <div className="bg-cream rounded-3xl border border-ink/8 p-16 text-center">
                  <p className="font-display text-2xl mb-3">Aucun psychologue trouvé</p>
                  <p className="text-ink/60 mb-6">
                    Essayez avec un autre code postal, une ville voisine ou élargissez votre filtre prix.
                  </p>
                  <button
                    onClick={() => {
                      setQuery('');
                      setMaxPrice(120);
                    }}
                    className="btn-ember"
                  >
                    Réinitialiser les filtres
                  </button>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-5">
                  {filtered.map((p, i) => (
                    <Reveal key={p.slug} delay={Math.min(i * 50, 400)}>
                      <PsychologueCard p={p} />
                    </Reveal>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function PsychologuesPage() {
  return (
    <Suspense fallback={<div className="container-custom py-32 text-center text-ink/60">Chargement…</div>}>
      <PsychologuesContent />
    </Suspense>
  );
}
