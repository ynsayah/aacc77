import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { ArrowUpRight, Heart, Award, Globe, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'À propos — L\'association AACC, depuis 2009',
  description:
    "AACC est une association loi 1901 fondée en 2009 à Melun. Notre mission : rendre l'accès au test psychotechnique simple, juste et humain. Une partie des bénéfices reversée à la sécurité routière.",
  alternates: { canonical: 'https://www.aacc77.fr/a-propos' },
};

const values = [
  { icon: Heart, title: 'Une association', body: 'AACC est une association loi 1901. Pas d\'actionnaires, pas de pression commerciale. Un outil au service de la mission, pas un business à scaler.' },
  { icon: Award, title: 'Praticiens vérifiés', body: 'Chaque psychologue est diplômé d\'État, inscrit ADELI, formé à l\'évaluation des conducteurs. Casier judiciaire contrôlé.' },
  { icon: Users, title: 'L\'humain d\'abord', body: 'Pas de scripts, pas d\'automatisation excessive. Nos psychologues prennent le temps qu\'il faut avec chaque candidat.' },
  { icon: Globe, title: 'Présents partout', body: 'De la Bretagne à la Provence, en passant par les territoires d\'outre-mer. 95 départements couverts, 500+ psychologues partenaires.' },
];

export default function AProposPage() {
  return (
    <>
      <section className="pt-12 lg:pt-20 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-amber-100/50 blur-3xl rounded-full" />
        </div>
        <div className="container-custom">
          <Reveal>
            <p className="eyebrow mb-8">À propos d'AACC</p>
          </Reveal>
          <div className="grid lg:grid-cols-12 gap-12">
            <Reveal delay={100} className="lg:col-span-8">
              <h1 className="font-display font-light text-display-xl text-balance leading-[0.95]">
                Une association,
                <br />
                <em className="text-navy-600">une mission, une équipe</em>.
              </h1>
            </Reveal>
            <Reveal delay={300} className="lg:col-span-4 lg:pt-12">
              <p className="text-ink/75 text-lg leading-relaxed">
                <strong>AACC — Association pour l'Action d'une Conduite Citoyenne.</strong>
                {' '}Régie par la loi 1901, basée à Melun, créée en 2009.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-cream-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-12">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow mb-6">Notre raison d'être</p>
              <h2 className="font-display font-light text-display-md text-balance leading-tight">
                Faciliter l'accès aux tests psychotechniques
                <em className="text-navy-600"> sans dénaturer la mission</em>.
              </h2>
            </Reveal>
            <div className="lg:col-span-7 space-y-6 text-ink/80 text-lg leading-relaxed">
              <Reveal delay={150}>
                <p>
                  Le marché du test psychotechnique est dominé par de grandes plateformes commerciales,
                  cherchant à industrialiser la prise de rendez-vous au détriment de la qualité de
                  l'accompagnement.
                </p>
              </Reveal>
              <Reveal delay={250}>
                <p>
                  AACC a une autre approche : celle d'une <strong>association loi 1901</strong>,
                  qui met en relation des candidats et des praticiens, sans intermédiation commerciale
                  agressive. Tarifs transparents, profils détaillés, avis vérifiés.
                </p>
              </Reveal>
              <Reveal delay={350}>
                <p>
                  Notre indépendance financière vient des cotisations des psychologues partenaires et
                  d'une partie reversée à des actions de sécurité routière. Aucune publicité, aucune
                  mise en avant payante.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-cream">
        <div className="container-custom">
          <Reveal>
            <p className="eyebrow mb-6">Nos valeurs</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-display font-light text-display-md text-balance max-w-3xl mb-16">
              Quatre principes
              <em className="text-navy-600"> qui guident</em> nos choix.
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 100}>
                <div className="bg-cream-50 rounded-3xl p-10 border border-ink/8 h-full hover:border-navy-300 transition-colors group">
                  <div className="flex items-start justify-between mb-8">
                    <div className="w-14 h-14 rounded-2xl bg-navy-100 flex items-center justify-center group-hover:bg-navy-600 transition-colors">
                      <v.icon className="w-6 h-6 text-navy-700 group-hover:text-cream transition-colors" />
                    </div>
                    <span className="font-mono text-sm text-ink/30">0{i + 1}</span>
                  </div>
                  <h3 className="font-display text-2xl mb-3">{v.title}</h3>
                  <p className="text-ink/70 leading-relaxed">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="engagement" className="py-24 lg:py-32 bg-ink text-cream relative overflow-hidden">
        <div className="absolute inset-0 grain-overlay opacity-50 pointer-events-none" />
        <div className="container-custom relative">
          <div className="grid lg:grid-cols-12 gap-12">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow eyebrow-light text-cream/50 mb-6">Notre engagement</p>
              <h2 className="font-display font-light text-display-md text-balance leading-tight">
                Au-delà du test,
                <em className="text-amber-300"> une mission</em>.
              </h2>
            </Reveal>
            <div className="lg:col-span-7 space-y-6 text-cream/85 text-lg leading-relaxed">
              <Reveal delay={150}>
                <p>
                  L'AACC ne se limite pas à organiser des tests. Une partie de notre activité est
                  reversée à des actions concrètes de prévention routière : interventions en
                  établissements scolaires, soutien à des associations de victimes, sensibilisation
                  aux conduites à risque.
                </p>
              </Reveal>
              <Reveal delay={250}>
                <p>
                  C'est ce qui justifie notre statut associatif. Le test psychotechnique n'est pas
                  qu'une obligation administrative — c'est un moment où l'on réfléchit à ses pratiques.
                  Nous prenons cette dimension au sérieux.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-navy-600 text-cream">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-12 items-end">
            <Reveal className="lg:col-span-8">
              <h2 className="font-display font-light text-display-lg text-balance">
                Rejoignez le mouvement.
                <br />
                <em>Citoyennement.</em>
              </h2>
            </Reveal>
            <Reveal delay={200} className="lg:col-span-4">
              <Link
                href="/psychologues"
                className="bg-amber-500 hover:bg-amber-400 text-ink rounded-full px-8 py-5 font-medium transition-all hover:shadow-2xl inline-flex items-center justify-between gap-3 w-full group"
              >
                <span>Réserver un test</span>
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:rotate-45" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
