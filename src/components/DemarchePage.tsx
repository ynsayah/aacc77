import Link from 'next/link';
import { ArrowUpRight, Phone, ArrowLeft, CheckCircle2 } from 'lucide-react';
import Reveal from './Reveal';

type DemarcheData = {
  eyebrow: string;
  titre: string;
  titreEmphasis: string;
  intro: string;
  qui: string;
  etapes: { titre: string; description: string }[];
  duree: string;
  cout: string;
  documents: string[];
  questions: { q: string; a: string }[];
};

export default function DemarchePage({ data }: { data: DemarcheData }) {
  return (
    <>
      <nav aria-label="Fil d'Ariane" className="container-custom pt-8 pb-4">
        <ol className="flex items-center gap-2 text-sm text-ink/60">
          <li><Link href="/" className="hover:text-navy-700">Accueil</Link></li>
          <li>/</li>
          <li><Link href="/demarches" className="hover:text-navy-700">Démarches</Link></li>
          <li>/</li>
          <li className="text-ink font-medium">{data.eyebrow}</li>
        </ol>
      </nav>

      <section className="pt-8 pb-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-100/40 blur-3xl rounded-full -translate-y-1/3" />
        <div className="container-custom relative">
          <Link href="/demarches" className="inline-flex items-center gap-2 text-sm text-ink/60 hover:text-navy-700 transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" /> Toutes les démarches
          </Link>
          <Reveal>
            <p className="eyebrow mb-6">{data.eyebrow}</p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display font-light text-display-xl text-balance max-w-5xl leading-[0.95]">
              {data.titre}
              <br />
              <em className="text-navy-600">{data.titreEmphasis}</em>
            </h1>
          </Reveal>
          <Reveal delay={250}>
            <p className="text-ink/75 text-lg leading-relaxed max-w-2xl mt-8">
              {data.intro}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Bloc info clé */}
      <section className="pb-16">
        <div className="container-custom">
          <Reveal>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-cream-50 rounded-2xl border border-ink/8 p-6">
                <p className="eyebrow mb-3">Concerné·e si</p>
                <p className="text-ink/85 text-sm leading-relaxed">{data.qui}</p>
              </div>
              <div className="bg-cream-50 rounded-2xl border border-ink/8 p-6">
                <p className="eyebrow mb-3">Durée totale</p>
                <p className="font-display text-2xl">{data.duree}</p>
              </div>
              <div className="bg-cream-50 rounded-2xl border border-ink/8 p-6">
                <p className="eyebrow mb-3">Coût estimé</p>
                <p className="font-display text-2xl">{data.cout}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Étapes */}
      <section className="py-16 lg:py-24 bg-cream-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-8 mb-12">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow mb-6">Les étapes</p>
              <h2 className="font-display font-light text-display-md text-balance">
                Votre parcours,
                <em className="text-navy-600"> étape par étape</em>.
              </h2>
            </Reveal>
          </div>
          <div className="space-y-3">
            {data.etapes.map((etape, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="bg-cream rounded-2xl border border-ink/8 p-8 flex gap-6">
                  <span className="font-display italic text-4xl text-navy-600 leading-none shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="flex-1">
                    <h3 className="font-display text-xl lg:text-2xl mb-2">{etape.titre}</h3>
                    <p className="text-ink/75 leading-relaxed">{etape.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Documents à préparer */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-12">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow mb-6">Documents</p>
              <h2 className="font-display font-light text-display-md text-balance">
                À préparer
                <em className="text-navy-600"> avant le RDV</em>.
              </h2>
            </Reveal>
            <div className="lg:col-span-7">
              <ul className="space-y-3">
                {data.documents.map((doc) => (
                  <li key={doc} className="flex items-start gap-3 bg-cream-50 border border-ink/8 rounded-xl p-4">
                    <CheckCircle2 className="w-5 h-5 text-navy-600 mt-0.5 shrink-0" />
                    <span className="text-ink/85 leading-relaxed">{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ spécifique */}
      <section className="py-16 lg:py-24 bg-cream-50">
        <div className="container-custom max-w-4xl">
          <Reveal>
            <p className="eyebrow mb-6">Questions fréquentes</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-display font-light text-display-md text-balance mb-12">
              À propos de cette démarche.
            </h2>
          </Reveal>
          <div className="space-y-3">
            {data.questions.map((f, i) => (
              <Reveal key={i} delay={i * 60}>
                <details className="bg-cream rounded-2xl border border-ink/8 overflow-hidden group">
                  <summary className="cursor-pointer p-6 flex items-start justify-between gap-4 hover:bg-navy-50/40 transition-colors list-none">
                    <h3 className="font-display text-lg lg:text-xl text-balance leading-snug pr-4">{f.q}</h3>
                    <span className="shrink-0 mt-1 text-2xl text-ink/40 group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <div className="px-6 pb-6 text-ink/75 leading-relaxed border-t border-ink/8 pt-6">{f.a}</div>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-navy-600 text-cream">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <Reveal className="lg:col-span-8">
              <h2 className="font-display font-light text-display-md text-balance leading-[0.95]">
                Prêt à passer
                <br />
                <em>votre test ?</em>
              </h2>
            </Reveal>
            <Reveal delay={150} className="lg:col-span-4 flex flex-col gap-3">
              <Link href="/psychologues" className="bg-amber-500 hover:bg-amber-400 text-ink rounded-full px-8 py-5 font-medium transition-all hover:shadow-2xl inline-flex items-center justify-between group">
                <span>Réserver un test</span>
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:rotate-45" />
              </Link>
              <a href="tel:0950076029" className="border-2 border-cream/40 hover:border-cream hover:bg-cream/5 text-cream rounded-full px-8 py-5 font-medium transition-all inline-flex items-center justify-between">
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
