import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight, ArrowLeft, Users, Phone, Building, Info } from 'lucide-react';
import Reveal from '@/components/Reveal';
import PsychologueCard from '@/components/PsychologueCard';
import { departements, getDepartementByCode, getPsychologuesByDepartement } from '@/data/psychologues';

export async function generateStaticParams() {
  return departements.map((d) => ({ code: d.code }));
}

export async function generateMetadata({ params }: { params: Promise<{ code: string }> }): Promise<Metadata> {
  const { code } = await params;
  const d = getDepartementByCode(code);
  if (!d) return { title: 'Département introuvable' };

  const psy = getPsychologuesByDepartement(code);
  const title = `Test psychotechnique ${d.nom} (${d.code}) — Psychologues agréés`;
  const description = `${psy.length} psychologue${psy.length > 1 ? 's' : ''} agréé${psy.length > 1 ? 's' : ''} en ${d.nom} pour votre test psychotechnique du permis. Tarifs ${d.prixMin}–${d.prixMax} €. Préfecture : ${d.prefecture}. Réservez en ligne.`;

  return {
    title,
    description,
    alternates: { canonical: `https://www.aacc77.fr/departements/${d.code}` },
    openGraph: { title, description, url: `https://www.aacc77.fr/departements/${d.code}`, type: 'website', locale: 'fr_FR' },
    keywords: [
      `test psychotechnique ${d.nom}`,
      `test psychotechnique ${d.code}`,
      `psychologue ${d.nom}`,
      `psychologue ${d.prefecture}`,
      `permis ${d.nom}`,
      `centre psychotechnique ${d.code}`,
    ],
  };
}

export default async function DepartementPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const d = getDepartementByCode(code);
  if (!d) notFound();

  const psy = getPsychologuesByDepartement(code);
  const sameRegion = departements.filter((x) => x.region === d.region && x.code !== d.code).slice(0, 6);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `Psychologues agréés en ${d.nom}`,
    url: `https://www.aacc77.fr/departements/${d.code}`,
    description: `Liste des psychologues agréés pour le test psychotechnique en ${d.nom}.`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: psy.length,
      itemListElement: psy.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Psychologist',
          name: `${p.prenom} ${p.nom}`,
          url: `https://www.aacc77.fr/psychologue/${p.slug}`,
          address: { '@type': 'PostalAddress', addressLocality: p.ville, postalCode: p.codePostal },
        },
      })),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav aria-label="Fil d'Ariane" className="container-custom pt-8 pb-4">
        <ol className="flex items-center gap-2 text-sm text-ink/60">
          <li><Link href="/" className="hover:text-navy-700">Accueil</Link></li>
          <li>/</li>
          <li><Link href="/departements" className="hover:text-navy-700">Départements</Link></li>
          <li>/</li>
          <li className="text-ink font-medium">{d.nom} ({d.code})</li>
        </ol>
      </nav>

      <section className="pt-8 pb-16 lg:pb-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-100/40 blur-3xl rounded-full -translate-y-1/3" />
        <div className="container-custom relative">
          <Link href="/departements" className="inline-flex items-center gap-2 text-sm text-ink/60 hover:text-navy-700 transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" />
            Tous les départements
          </Link>

          <div className="grid lg:grid-cols-12 gap-10 items-end mb-16">
            <Reveal className="lg:col-span-8">
              <p className="eyebrow mb-4">
                <span className="text-navy-600">●</span> {d.region}
              </p>
              <h1 className="font-display font-light text-display-xl text-balance leading-[0.95]">
                Test psychotechnique
                <br />
                en <em className="text-navy-600">{d.nom}</em>
                <span className="font-mono text-3xl lg:text-5xl text-ink/30 ml-3 align-middle">
                  ({d.code})
                </span>
              </h1>
            </Reveal>
            <Reveal delay={150} className="lg:col-span-4">
              <p className="text-ink/75 leading-relaxed">
                {psy.length} psychologue{psy.length > 1 ? 's' : ''} référencé{psy.length > 1 ? 's' : ''}
                {' '}dans le département. Préfecture : <strong>{d.prefecture}</strong>.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Reveal delay={150}>
              <div className="bg-cream-50 rounded-2xl p-6 border border-ink/8">
                <Users className="w-5 h-5 text-navy-600 mb-2" />
                <p className="font-display text-3xl">{psy.length}</p>
                <p className="text-sm text-ink/60 mt-1">Psychologues agréés</p>
              </div>
            </Reveal>
            <Reveal delay={200}>
              <div className="bg-cream-50 rounded-2xl p-6 border border-ink/8">
                <p className="text-xs text-ink/50 uppercase tracking-wider mb-1">Tarifs</p>
                <p className="font-display text-3xl">{d.prixMin}–{d.prixMax} €</p>
                <p className="text-sm text-ink/60 mt-1">Selon le praticien</p>
              </div>
            </Reveal>
            <Reveal delay={250}>
              <div className="bg-cream-50 rounded-2xl p-6 border border-ink/8">
                <Building className="w-5 h-5 text-navy-600 mb-2" />
                <p className="font-display text-2xl leading-tight">{d.prefecture}</p>
                <p className="text-sm text-ink/60 mt-1">Préfecture</p>
              </div>
            </Reveal>
            <Reveal delay={300}>
              <div className="bg-cream-50 rounded-2xl p-6 border border-ink/8">
                <p className="text-xs text-ink/50 uppercase tracking-wider mb-1">Délai moyen</p>
                <p className="font-display text-3xl">~7 j</p>
                <p className="text-sm text-ink/60 mt-1">Pour un RDV</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-cream-50">
        <div className="container-custom">
          <Reveal>
            <h2 className="font-display font-light text-display-md text-balance mb-12 max-w-3xl">
              Les psychologues
              <em className="text-navy-600"> en {d.nom}</em>.
            </h2>
          </Reveal>

          {psy.length === 0 ? (
            <div className="bg-cream rounded-3xl border border-ink/8 p-16 text-center">
              <Info className="w-10 h-10 text-navy-600 mx-auto mb-4" />
              <p className="font-display text-2xl mb-3">Aucun psychologue référencé pour le moment</p>
              <p className="text-ink/60 mb-6 max-w-md mx-auto">
                Notre réseau est en cours d'extension dans ce département. Contactez-nous pour
                être orienté vers le centre AACC le plus proche.
              </p>
              <a href="tel:0950076029" className="btn-ember">
                <Phone className="w-4 h-4" />
                09 50 07 60 29
              </a>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {psy.map((p, i) => (
                <Reveal key={p.slug} delay={Math.min(i * 60, 400)}>
                  <PsychologueCard p={p} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-cream">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-12">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow mb-4">À propos du département</p>
              <h2 className="font-display font-light text-display-md text-balance leading-tight">
                Le test psychotechnique
                <em className="text-navy-600"> en {d.nom}</em>.
              </h2>
            </Reveal>
            <div className="lg:col-span-7 space-y-6 text-ink/80 leading-relaxed">
              <Reveal delay={150}>
                <p>
                  Le département <strong>{d.nom}</strong> ({d.code}) fait partie de la région
                  {' '}{d.region}. Sa préfecture, <strong>{d.prefecture}</strong>, gère les démarches liées
                  à la récupération du permis de conduire après suspension, annulation ou invalidation.
                </p>
              </Reveal>
              <Reveal delay={250}>
                <p>
                  Notre annuaire référence <strong>{psy.length} psychologue{psy.length > 1 ? 's' : ''} agréé{psy.length > 1 ? 's' : ''}</strong>
                  {' '}dans le département, tous diplômés d'État et inscrits ADELI. Les tarifs s'échelonnent de
                  {' '}<strong>{d.prixMin} à {d.prixMax} €</strong> selon le praticien et la commune.
                </p>
              </Reveal>
              <Reveal delay={350}>
                <p>
                  Le test psychotechnique est obligatoire pour récupérer le permis dans plusieurs cas :
                  suspension de 6 mois ou plus, annulation judiciaire, invalidation pour solde de points
                  nul. Le résultat est valable 6 mois et doit être présenté lors de la visite médicale.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {sameRegion.length > 0 && (
        <section className="py-16 lg:py-20 bg-ink text-cream">
          <div className="container-custom">
            <Reveal>
              <p className="eyebrow eyebrow-light text-cream/50 mb-4">Dans la même région</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="font-display text-3xl lg:text-4xl mb-10">
                Autres départements en {d.region}
              </h2>
            </Reveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {sameRegion.map((dr) => (
                <Link
                  key={dr.code}
                  href={`/departements/${dr.code}`}
                  className="group flex items-center justify-between gap-4 bg-cream/5 hover:bg-cream/10 border border-cream/10 rounded-xl p-5 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <span className="font-display italic text-2xl text-amber-300">{dr.code}</span>
                    <div>
                      <p className="font-medium">{dr.nom}</p>
                      <p className="text-xs text-cream/50 mt-0.5">{dr.nbPsy} psychologues</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-cream/40 group-hover:text-cream transition-colors" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
