import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight, ArrowLeft, MapPin, Phone, Building } from 'lucide-react';
import Reveal from '@/components/Reveal';
import PsychologueCard from '@/components/PsychologueCard';
import { grandesVilles, getVilleBySlug, psychologues, getDepartementByCode } from '@/data/psychologues';

export async function generateStaticParams() {
  return grandesVilles.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const v = getVilleBySlug(slug);
  if (!v) return { title: 'Ville introuvable' };

  const title = `Test psychotechnique ${v.nom} — Psychologues agréés à ${v.nom}`;
  const description = `Trouvez un psychologue agréé pour votre test psychotechnique du permis à ${v.nom} (${v.codePostal}). Tarifs transparents 80–120 €, document officiel le jour même, entraînement gratuit inclus.`;

  return {
    title,
    description,
    alternates: { canonical: `https://www.aacc77.fr/villes/${v.slug}` },
    openGraph: { title, description, url: `https://www.aacc77.fr/villes/${v.slug}`, type: 'website', locale: 'fr_FR' },
    keywords: [
      `test psychotechnique ${v.nom}`,
      `psychologue ${v.nom}`,
      `centre psychotechnique ${v.nom}`,
      `permis ${v.nom}`,
      `récupération permis ${v.nom}`,
      `psychologue agréé ${v.nom}`,
    ],
  };
}

export default async function VillePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const v = getVilleBySlug(slug);
  if (!v) notFound();

  const dep = getDepartementByCode(v.departement);
  // Psychologues dans la ville ou son département
  const psy = psychologues.filter((p) => p.ville.toLowerCase().includes(v.nom.toLowerCase()) || p.departement === v.departement);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `Test psychotechnique à ${v.nom}`,
    url: `https://www.aacc77.fr/villes/${v.slug}`,
    description: `Psychologues agréés pour le test psychotechnique du permis à ${v.nom}.`,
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
          <li><Link href="/psychologues" className="hover:text-navy-700">Centres</Link></li>
          <li>/</li>
          <li className="text-ink font-medium">{v.nom}</li>
        </ol>
      </nav>

      <section className="pt-8 pb-16 lg:pb-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-100/40 blur-3xl rounded-full -translate-y-1/3" />
        <div className="container-custom relative">
          <Link href="/psychologues" className="inline-flex items-center gap-2 text-sm text-ink/60 hover:text-navy-700 transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" />
            Tous les centres
          </Link>

          <Reveal>
            <p className="eyebrow mb-6">
              <span className="text-navy-600">●</span> {dep?.region}
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display font-light text-display-xl text-balance leading-[0.95] max-w-5xl">
              Test psychotechnique
              <br />
              à <em className="text-navy-600">{v.nom}</em>
            </h1>
          </Reveal>
          <Reveal delay={250}>
            <p className="text-ink/75 text-lg leading-relaxed max-w-2xl mt-8">
              {v.description} <strong>{psy.length} psychologue{psy.length > 1 ? 's' : ''} référencé{psy.length > 1 ? 's' : ''}</strong>
              {' '}à {v.nom} et alentours.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 bg-cream-50">
        <div className="container-custom">
          <Reveal>
            <h2 className="font-display font-light text-display-md text-balance mb-12 max-w-3xl">
              Les psychologues
              <em className="text-navy-600"> à {v.nom}</em>.
            </h2>
          </Reveal>

          {psy.length === 0 ? (
            <div className="bg-cream rounded-3xl border border-ink/8 p-16 text-center">
              <p className="font-display text-2xl mb-3">Aucun centre référencé pour l'instant</p>
              <p className="text-ink/60 mb-6 max-w-md mx-auto">
                Contactez-nous, nous vous orientons vers le centre le plus proche.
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
        <div className="container-custom max-w-4xl">
          <Reveal>
            <p className="eyebrow mb-6">Bon à savoir</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-display font-light text-display-md text-balance leading-tight mb-12">
              Passer son test psychotechnique
              <em className="text-navy-600"> à {v.nom}</em>.
            </h2>
          </Reveal>
          <div className="space-y-6 text-ink/80 leading-relaxed text-lg">
            <Reveal delay={150}>
              <p>
                À <strong>{v.nom}</strong>, vous avez accès à un réseau de psychologues partenaires AACC,
                tous diplômés d'État et inscrits ADELI. Les centres sont situés en zones accessibles, à
                proximité des transports en commun ou avec parking à disposition.
              </p>
            </Reveal>
            <Reveal delay={250}>
              <p>
                Les tarifs à <strong>{v.nom}</strong> se situent dans la fourchette habituelle de
                {' '}<strong>{dep?.prixMin}–{dep?.prixMax} €</strong> pour un test complet (entretien
                individuel + 5 épreuves sur ordinateur). Le document officiel vous est remis le jour même.
              </p>
            </Reveal>
            <Reveal delay={350}>
              <p>
                La préfecture du département ({dep?.prefecture}) gère ensuite les démarches de
                récupération de votre permis. Notre équipe peut vous orienter sur le processus complet
                à suivre, étape par étape, pour récupérer votre permis dans les meilleurs délais.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-20 bg-navy-600 text-cream">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <Reveal className="lg:col-span-8">
              <p className="eyebrow eyebrow-light text-cream/60 mb-6">À {v.nom}</p>
              <h2 className="font-display font-light text-display-md text-balance leading-[0.95]">
                Réservez votre test
                <br />
                <em>en quelques clics</em>.
              </h2>
            </Reveal>
            <Reveal delay={150} className="lg:col-span-4 flex flex-col gap-3">
              <Link href="/psychologues" className="bg-amber-500 hover:bg-amber-400 text-ink rounded-full px-8 py-5 font-medium transition-all hover:shadow-2xl inline-flex items-center justify-between">
                <span>Choisir un centre</span>
                <ArrowUpRight className="w-5 h-5" />
              </Link>
              <a href="tel:0950076029" className="border-2 border-cream/40 hover:border-cream text-cream rounded-full px-8 py-5 font-medium transition-all inline-flex items-center justify-between">
                <span>09 50 07 60 29</span>
                <Phone className="w-5 h-5" />
              </a>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
