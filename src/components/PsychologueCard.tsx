import Link from 'next/link';
import { Star, MapPin, ArrowUpRight, Globe } from 'lucide-react';
import type { Psychologue } from '@/data/psychologues';

export default function PsychologueCard({ p }: { p: Psychologue }) {
  return (
    <Link
      href={`/psychologue/${p.slug}`}
      className="group block bg-cream rounded-2xl border border-ink/8 p-6 hover:border-navy-300 hover:shadow-lg transition-all h-full"
    >
      <div className="flex items-start gap-4 mb-5">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-navy-200 to-navy-400 flex items-center justify-center shrink-0 font-display text-lg text-navy-900">
          {p.prenom[0]}{p.nom[0]}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-display text-xl leading-tight truncate">
            {p.prenom} {p.nom}
          </h3>
          <p className="text-sm text-ink/55 mt-1 inline-flex items-center gap-1.5">
            <MapPin className="w-3 h-3" />
            {p.ville}
          </p>
        </div>
        <ArrowUpRight className="w-4 h-4 text-ink/30 group-hover:text-navy-700 shrink-0" />
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {p.specialites.slice(0, 2).map((s) => (
          <span key={s} className="text-[10px] uppercase tracking-wider font-mono bg-navy-100 text-navy-700 px-2.5 py-1 rounded-full">
            {s}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-ink/8 text-sm">
        <div className="flex items-center gap-1.5">
          <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
          <span className="font-medium">{p.rating}</span>
          <span className="text-ink/40">({p.reviews})</span>
        </div>
        <span className="font-mono font-medium text-ink">{p.prix} €</span>
      </div>

      {p.langues.length > 1 && (
        <p className="text-xs text-ink/50 mt-3 inline-flex items-center gap-1.5">
          <Globe className="w-3 h-3" />
          {p.langues.join(' · ')}
        </p>
      )}
    </Link>
  );
}
