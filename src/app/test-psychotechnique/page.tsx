import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { ArrowUpRight, Clock, Award, Shield, Brain, Eye, Zap, Hand, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Test psychotechnique du permis : déroulement, prix, préparation',
  description:
    'Tout savoir sur le test psychotechnique du permis : à quoi il sert, comment il se déroule (6 épreuves, ~45 min), combien il coûte (80–120 €), comment se préparer. Guide complet par l\'AACC.',
  alternates: { canonical: 'https://www.aacc77.fr/test-psychotechnique' },
  keywords: [
    'test psychotechnique',
    'test psychotechnique permis',
    'déroulement test psychotechnique',
    'prix test psychotechnique',
    'préparation test psychotechnique',
    'épreuves test psychotechnique',
  ],
};

const exercices = [
  { icon: Hand, name: 'Stabilité des mains', desc: 'Tracer des lignes en suivant un modèle. Précision et coordination fine.' },
  { icon: Zap, name: 'Temps de réaction', desc: 'Réagir le plus vite possible à des stimuli visuels et sonores.' },
  { icon: Eye, name: 'Coordination visuomotrice', desc: 'Coordonner ce que vos yeux voient avec les gestes de vos mains.' },
  { icon: Brain, name: 'Test de raisonnement (Bonnardel B101)', desc: 'Test de logique reconnu, utilisé partout en France.' },
  { icon: Eye, name: 'Attention et concentration', desc: 'Détecter des éléments précis dans un environnement saturé.' },
  { icon: Users, name: 'Entretien individuel', desc: 'Discussion de 10–15 min avec un psychologue, sans jugement.' },
];

export default function TestPsychotechniquePage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Combien coûte un test psychotechnique du permis ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Le tarif d\'un test psychotechnique du permis varie de 80 à 120 € selon le département et le psychologue choisi. Tous les tarifs sont affichés sur AACC avant toute réservation, sans frais cachés.',
        },
      },
      {
        '@type': 'Question',
        name: 'Combien de temps dure le test psychotechnique ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Le test psychotechnique dure environ 40 à 45 minutes. Il commence par un entretien individuel de 10–15 minutes, suivi des épreuves sur ordinateur (réflexes, attention, coordination).',
        },
      },
      {
        '@type': 'Question',
        name: 'Quelle est la durée de validité du test psychotechnique ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Le résultat est valable 6 mois à compter de la date de passation. Vous devez achever vos démarches en préfecture dans cette période.',
        },
      },
      {
        '@type': 'Question',
        name: 'Quel est le taux de réussite ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Le taux de réussite est de 99 % sur le réseau AACC. L\'entraînement gratuit inclus avec chaque réservation aide à se préparer sereinement.',
        },
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Hero */}
      <section className="pt-12 lg:pt-20 pb-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-100/40 blur-3xl rounded-full -translate-y-1/3" />
        <div className="container-custom relative">
          <Reveal>
            <p className="eyebrow mb-6">Le test psychotechnique</p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display font-light text-display-xl text-balance max-w-5xl">
              Une évaluation simple,
              <br />
              <em className="text-navy-600">conçue pour évaluer votre aptitude</em>.
            </h1>
          </Reveal>
          <Reveal delay={250}>
            <div className="grid md:grid-cols-3 gap-6 mt-16 max-w-4xl">
              {[
                { icon: Clock, t: '~45 min', l: 'Durée du test' },
                { icon: Award, t: '99 %', l: 'Taux de réussite' },
                { icon: Shield, t: '6 mois', l: 'Validité du résultat' },
              ].map((s) => (
                <div key={s.l} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-navy-50 border border-navy-100 flex items-center justify-center shrink-0">
                    <s.icon className="w-5 h-5 text-navy-700" />
                  </div>
                  <div>
                    <p className="font-display text-3xl">{s.t}</p>
                    <p className="text-sm text-ink/60">{s.l}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Définition */}
      <section className="py-20 lg:py-28 bg-cream-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-12">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow mb-6">Définition</p>
              <h2 className="font-display font-light text-display-md text-balance leading-tight">
                Qu'est-ce qu'un test psychotechnique ?
              </h2>
            </Reveal>
            <div className="lg:col-span-7 space-y-6 text-ink/80 leading-relaxed text-lg">
              <Reveal delay={150}>
                <p>
                  Le <strong>test psychotechnique du permis de conduire</strong> est une évaluation
                  des capacités cognitives d'un conducteur. Il est obligatoire pour récupérer le
                  permis suite à une <strong>suspension de 6 mois ou plus, une annulation ou une
                  invalidation</strong>.
                </p>
              </Reveal>
              <Reveal delay={250}>
                <p>
                  Il mesure votre capacité à <strong>réagir, vous concentrer, coordonner vos gestes
                  et raisonner</strong> dans des situations comparables à celles de la conduite.
                  Il ne s'agit pas d'un examen de connaissances routières — vous n'avez pas à
                  réviser le code.
                </p>
              </Reveal>
              <Reveal delay={350}>
                <p>
                  Le test est encadré par un <strong>psychologue diplômé d'État, inscrit au
                  répertoire ADELI</strong>, formé à l'évaluation des conducteurs. Le résultat
                  vous est remis le jour même.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Déroulement */}
      <section id="deroulement" className="py-24 lg:py-32 bg-cream">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-8 mb-16">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow mb-6">Déroulement</p>
              <h2 className="font-display font-light text-display-lg text-balance">
                Six épreuves, dans une ambiance
                <em className="text-navy-600"> détendue</em>.
              </h2>
            </Reveal>
            <Reveal delay={150} className="lg:col-span-4 lg:col-start-9">
              <p className="text-ink/70 text-lg leading-relaxed">
                Aucun piège. Chaque exercice est expliqué clairement avant de commencer.
                Vous pouvez faire des essais. L'objectif n'est pas de vous coller — c'est d'évaluer.
              </p>
            </Reveal>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-ink/10">
            {exercices.map((e, i) => (
              <Reveal key={e.name} delay={i * 80}>
                <div className="bg-cream p-8 h-full hover:bg-navy-50/40 transition-colors duration-500 group">
                  <div className="flex items-start justify-between mb-6">
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink/40">
                      Épreuve {String(i + 1).padStart(2, '0')}
                    </p>
                    <e.icon className="w-5 h-5 text-ink/40 group-hover:text-navy-600 transition-colors" />
                  </div>
                  <h3 className="font-display text-2xl mb-4 text-balance">{e.name}</h3>
                  <p className="text-ink/70 leading-relaxed text-sm">{e.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Préparation */}
      <section id="preparation" className="py-24 lg:py-32 bg-cream-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-12">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow mb-6">Préparation</p>
              <h2 className="font-display font-light text-display-md text-balance leading-tight mb-6">
                Comment bien
                <em className="text-navy-600"> se préparer</em> ?
              </h2>
              <p className="text-ink/70 leading-relaxed mb-8">
                Aucune révision théorique n'est nécessaire. La meilleure préparation reste la
                tranquillité d'esprit, un bon sommeil, et la familiarisation avec les exercices.
              </p>
              <Link href="/entrainement" className="btn-ember">
                Accéder à l'entraînement gratuit
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Reveal>

            <div className="lg:col-span-7 space-y-3">
              {[
                { t: 'Dormez bien la veille', d: 'Le test évalue vos capacités cognitives — la fatigue les diminue. 7–8 heures de sommeil sont idéales.' },
                { t: 'Évitez l\'alcool et l\'excès de café', d: 'Pas d\'alcool dans les 24h précédentes. Limitez la caféine pour ne pas fausser vos réactions.' },
                { t: 'Arrivez en avance', d: 'Prévoyez 10–15 minutes d\'avance. Le stress des dernières minutes peut perturber les premiers exercices.' },
                { t: 'Apportez votre pièce d\'identité', d: 'Carte d\'identité ou passeport en cours de validité. Le psychologue doit vérifier votre identité.' },
                { t: 'Portez vos lunettes ou lentilles', d: 'Comme dans la vraie vie au volant. Apportez vos verres correcteurs si vous en utilisez.' },
              ].map((tip, i) => (
                <Reveal key={tip.t} delay={i * 60}>
                  <div className="bg-cream rounded-2xl border border-ink/8 p-6 flex gap-5">
                    <span className="font-display italic text-3xl text-navy-600 leading-none">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="font-medium text-lg mb-1">{tip.t}</h3>
                      <p className="text-ink/70 text-sm leading-relaxed">{tip.d}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-navy-600 text-cream">
        <div className="container-custom text-center">
          <Reveal>
            <h2 className="font-display font-light text-display-md text-balance max-w-3xl mx-auto mb-8">
              Prêt à passer votre test ?
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <Link href="/psychologues" className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-ink rounded-full px-8 py-5 font-medium transition-all hover:shadow-2xl">
              Trouver un psychologue
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
