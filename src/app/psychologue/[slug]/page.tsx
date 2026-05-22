import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Star, MapPin, Award, Globe, Phone, ArrowUpRight, ArrowLeft, CheckCircle2, Clock, Building } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { psychologues, getPsychologueBySlug, getDepartementByCode } from '@/data/psychologues';

export async function generateStaticParams() {
  return psychologues.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPsychologueBySlug(slug);
  if (!p) return { title: 'Psychologue introuvable' };

  const dep = getDepartementByCode(p.departement);
  const title = `${p.prenom} ${p.nom} — Psychologue agréé ${p.ville} (${p.codePostal})`;
  const description = `Prenez rendez-vous avec ${p.prenom} ${p.nom}, psychologue diplômé d'État inscrit ADELI à ${p.ville}. ${p.experience} ans d'expérience, ${p.rating}/5 sur ${p.reviews} avis. Test psychotechnique pour permis. Tarif : ${p.prix} €.`;

  return {
    title,
    description,
    alternates: { canonical: `https://www.aacc77.fr/psychologue/${p.slug}` },
    openGraph: {
      title,
      description,
      url: `https://www.aacc77.fr/psychologue/${p.slug}`,
      type: 'profile',
      locale: 'fr_FR',
    },
    keywords: [
      `psychologue ${p.ville}`,
      `test psychotechnique ${p.ville}`,
      `${p.prenom} ${p.nom}`,
      `psychologue agréé ${dep?.nom}`,
      'permis de conduire',
      'ADELI',
    ],
  };
}

export default async function PsychologuePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPsychologueBySlug(slug);
  if (!p) notFound();

  const dep = getDepartementByCode(p.departement);

  const others = psychologues
    .filter((o) => o.departement === p.departement && o.slug !== p.slug)
    .slice(0, 3);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Person', 'Psychologist'],
        '@id': `https://www.aacc77.fr/psychologue/${p.slug}#person`,
        givenName: p.prenom,
        familyName: p.nom,
        name: `${p.prenom} ${p.nom}`,
        jobTitle: 'Psychologue agréée — Tests psychotechniques',
        description: p.bio,
        knowsLanguage: p.langues,
        identifier: { '@type': 'PropertyValue', propertyID: 'ADELI', value: p.adeli },
        address: {
          '@type': 'PostalAddress',
          streetAddress: p.adresse,
          addressLocality: p.ville,
          postalCode: p.codePostal,
          addressRegion: dep?.region,
          addressCountry: 'FR',
        },
      },
      {
        '@type': 'MedicalBusiness',
        '@id': `https://www.aacc77.fr/psychologue/${p.slug}#business`,
        name: `Cabinet de ${p.prenom} ${p.nom}`,
        url: `https://www.aacc77.fr/psychologue/${p.slug}`,
        priceRange: `${p.prix}€`,
        telephone: '+33-9-50-07-60-29',
        address: {
          '@type': 'PostalAddress',
          streetAddress: p.adresse,
          addressLocality: p.ville,
          postalCode: p.codePostal,
          addressCountry: 'FR',
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: p.rating,
          reviewCount: p.reviews,
          bestRating: 5,
          worstRating: 1,
        },
        medicalSpecialty: 'Psychology',
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav aria-label="Fil d'Ariane" className="container-custom pt-8 pb-4">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-ink/60">
          <li><Link href="/" className="hover:text-navy-700">Accueil</Link></li>
          <li>/</li>
          <li><Link href="/psychologues" className="hover:text-navy-700">Psychologues</Link></li>
          <li>/</li>
          <li>
            <Link href={`/departements/${p.departement}`} className="hover:text-navy-700">
              {dep?.nom} ({p.departement})
            </Link>
          </li>
          <li>/</li>
          <li className="text-ink font-medium">{p.prenom} {p.nom}</li>
        </ol>
      </nav>

      <section className="pt-8 pb-16 lg:pb-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-100/40 blur-3xl rounded-full -translate-y-1/3" />
        <div className="container-custom relative">
          <Link href="/psychologues" className="inline-flex items-center gap-2 text-sm text-ink/60 hover:text-navy-700 transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" />
            Retour à la liste
          </Link>

          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8">
              <div className="flex items-start gap-6 mb-8">
                <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-gradient-to-br from-navy-200 to-navy-400 flex items-center justify-center shrink-0 font-display text-3xl lg:text-4xl text-navy-900">
                  {p.prenom[0]}{p.nom[0]}
                </div>
                <div>
                  <p className="eyebrow mb-3">Psychologue agréée</p>
                  <h1 className="font-display font-light text-display-lg leading-[0.95] text-balance">
                    {p.prenom} <em className="text-navy-600">{p.nom}</em>
                  </h1>
                  <p className="text-ink/70 mt-3 text-lg inline-flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {p.adresse}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
                <div className="bg-cream-50 rounded-2xl p-5 border border-ink/8">
                  <div className="flex items-center gap-1 mb-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(p.rating) ? 'fill-amber-500 text-amber-500' : 'text-ink/15'}`} />
                    ))}
                  </div>
                  <p className="font-display text-2xl">{p.rating}</p>
                  <p className="text-xs text-ink/60">{p.reviews} avis</p>
                </div>
                <div className="bg-cream-50 rounded-2xl p-5 border border-ink/8">
                  <Award className="w-4 h-4 text-navy-600 mb-1" />
                  <p className="font-display text-2xl">{p.experience} ans</p>
                  <p className="text-xs text-ink/60">d'expérience</p>
                </div>
                <div className="bg-cream-50 rounded-2xl p-5 border border-ink/8">
                  <Clock className="w-4 h-4 text-navy-600 mb-1" />
                  <p className="font-display text-2xl">~45 min</p>
                  <p className="text-xs text-ink/60">durée du test</p>
                </div>
                <div className="bg-cream-50 rounded-2xl p-5 border border-ink/8">
                  <p className="text-xs text-ink/50 uppercase tracking-wider mb-1">Tarif</p>
                  <p className="font-display text-2xl">{p.prix} €</p>
                  <p className="text-xs text-ink/60">tout compris</p>
                </div>
              </div>

              <Reveal>
                <div className="prose prose-lg max-w-none">
                  <p className="eyebrow mb-4">Présentation</p>
                  <p className="font-display italic text-2xl lg:text-3xl text-balance leading-snug text-ink mb-8">
                    « {p.bio} »
                  </p>
                </div>
              </Reveal>

              <Reveal delay={150}>
                <div className="mb-10">
                  <p className="eyebrow mb-4">Spécialités</p>
                  <div className="flex flex-wrap gap-2">
                    {p.specialites.map((s) => (
                      <span key={s} className="px-4 py-2 bg-navy-50 border border-navy-200 text-navy-800 rounded-full text-sm">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={200}>
                <div className="mb-10">
                  <p className="eyebrow mb-4">Langues parlées</p>
                  <div className="flex flex-wrap gap-2">
                    {p.langues.map((l) => (
                      <span key={l} className="inline-flex items-center gap-1.5 text-ink/80">
                        <Globe className="w-3.5 h-3.5" />
                        {l}
                        <span className="text-ink/30 mx-2">·</span>
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={250}>
                <div className="bg-cream-50 rounded-2xl border border-ink/8 p-6 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-navy-100 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-navy-700" />
                  </div>
                  <div>
                    <p className="font-medium mb-1">Psychologue diplômée d'État vérifiée</p>
                    <p className="text-sm text-ink/70">
                      Numéro ADELI : <span className="font-mono">{p.adeli}</span> — Inscription à
                      l'Agence Régionale de Santé. Diplômes et formations contrôlés à l'inscription
                      au réseau AACC.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-28 bg-cream rounded-3xl border border-ink/10 p-8 shadow-xl shadow-navy-900/5">
                <p className="eyebrow mb-4">Réservation</p>
                <p className="font-display text-3xl mb-2">{p.prix} €</p>
                <p className="text-sm text-ink/60 mb-6">
                  Test psychotechnique complet (~45 min, résultat le jour même).
                </p>

                <a href="tel:0950076029" className="btn-ember w-full justify-center mb-3">
                  <Phone className="w-4 h-4" />
                  Appeler pour réserver
                </a>
                <a
                  href={`mailto:contact@aacc77.fr?subject=Demande de RDV avec ${p.prenom} ${p.nom}`}
                  className="btn-secondary w-full justify-center"
                >
                  Demander un créneau
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <div className="border-t border-ink/8 mt-6 pt-6 space-y-3 text-sm text-ink/70">
                  <p className="flex items-start gap-3">
                    <Building className="w-4 h-4 mt-0.5 shrink-0 text-navy-600" />
                    <span>{p.cabinetType === 'centre' ? 'Centre AACC' : p.cabinetType === 'pole_medical' ? 'Pôle médical' : 'Cabinet privé'}</span>
                  </p>
                  <p className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-navy-600" />
                    <span>Annulation gratuite jusqu'à 48h</span>
                  </p>
                  <p className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-navy-600" />
                    <span>Document officiel valable 6 mois</span>
                  </p>
                  <p className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-navy-600" />
                    <span>Entraînement gratuit inclus</span>
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="py-20 bg-cream-50 border-t border-ink/8">
          <div className="container-custom">
            <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
              <div>
                <p className="eyebrow mb-3">À proximité</p>
                <h2 className="font-display text-3xl lg:text-4xl text-balance">
                  Autres psychologues en {dep?.nom}
                </h2>
              </div>
              <Link href={`/departements/${p.departement}`} className="inline-flex items-center gap-2 text-ink hover:text-navy-700 group">
                Voir tous les psychologues du {p.departement}
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {others.map((o) => (
                <Link
                  key={o.slug}
                  href={`/psychologue/${o.slug}`}
                  className="group block bg-cream rounded-2xl p-6 border border-ink/8 hover:border-navy-400 transition-colors"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-navy-200 to-navy-400 flex items-center justify-center font-display text-navy-900">
                      {o.prenom[0]}{o.nom[0]}
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-ink/30 group-hover:text-navy-700" />
                  </div>
                  <h3 className="font-display text-xl">{o.prenom} {o.nom}</h3>
                  <p className="text-sm text-ink/60 mt-1">{o.ville}</p>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-ink/8 text-sm">
                    <span className="inline-flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      {o.rating}
                    </span>
                    <span className="font-mono">{o.prix} €</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
