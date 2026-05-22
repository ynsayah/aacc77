import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Users } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { departements } from '@/data/psychologues';

export const metadata: Metadata = {
  title: 'Test psychotechnique par département — Couverture nationale',
  description:
    'Trouvez un psychologue agréé pour votre test psychotechnique du permis dans votre département. 95 départements couverts, 500+ praticiens.',
  alternates: { canonical: 'https://www.aacc77.fr/departements' },
};

export default function DepartementsPage() {
  const byRegion = departements.reduce<Record<string, typeof departements>>((acc, d) => {
    acc[d.region] = acc[d.region] || [];
    acc[d.region].push(d);
    return acc;
  }, {});
  const sortedRegions = Object.keys(byRegion).sort();

  return (
    <>
      <section className="pt-12 lg:pt-20 pb-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-100/40 blur-3xl rounded-full -translate-y-1/3" />
        <div className="container-custom relative">
          <Reveal>
            <p className="eyebrow mb-6">Test psychotechnique en France</p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display font-light text-display-xl text-balance max-w-4xl">
              Trouvez votre psychologue,
              <br />
              <em className="text-navy-600">département par département</em>.
            </h1>
          </Reveal>
          <Reveal delay={250}>
            <p className="text-ink/75 text-lg leading-relaxed max-w-2xl mt-8">
              Chaque département dispose de psychologues agréés référencés sur AACC. Cliquez
              sur le vôtre pour découvrir les praticiens, tarifs et avis.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-cream-50">
        <div className="container-custom space-y-16">
          {sortedRegions.map((region, ri) => (
            <Reveal key={region} delay={ri * 50}>
              <div>
                <h2 className="font-display text-3xl mb-2 flex items-baseline gap-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-navy-700">Région</span>
                  {region}
                </h2>
                <p className="text-ink/60 text-sm mb-8">
                  {byRegion[region].length} département{byRegion[region].length > 1 ? 's' : ''} ·{' '}
                  {byRegion[region].reduce((s, d) => s + d.nbPsy, 0)} psychologues
                </p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {byRegion[region].map((d) => (
                    <Link
                      key={d.code}
                      href={`/departements/${d.code}`}
                      className="group flex items-start gap-4 bg-cream rounded-2xl p-5 border border-ink/8 hover:border-navy-400 hover:shadow-lg transition-all"
                    >
                      <span className="font-display italic text-3xl text-navy-600 leading-none mt-0.5">{d.code}</span>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-ink truncate">{d.nom}</p>
                        <p className="text-xs text-ink/55 mt-1 inline-flex items-center gap-1.5">
                          <Users className="w-3 h-3" />
                          {d.nbPsy} psy · {d.prixMin}–{d.prixMax} €
                        </p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-ink/30 group-hover:text-navy-700 transition-all shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
