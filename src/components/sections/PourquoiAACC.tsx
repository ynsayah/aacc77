'use client';

import Reveal from '../Reveal';
import { Heart, ShieldCheck, BookOpen, Eye } from 'lucide-react';

const points = [
  {
    icon: Heart,
    eyebrow: 'Notre statut',
    title: 'Une association, pas un business',
    body: 'AACC est une association loi 1901 fondée en 2009. Pas d\'actionnaires, pas de pression commerciale. Une partie des bénéfices est reversée à la sécurité routière.',
    contre: 'Pas comme les "leaders" cotés ou financés par fonds d\'investissement.',
  },
  {
    icon: Eye,
    eyebrow: 'Notre transparence',
    title: 'Les vrais prix, dès la première seconde',
    body: 'Le prix affiché est le prix payé. Pas de "réduction" cachée derrière un partenaire d\'auto-école. Pas de frais "dossier" inventés au paiement.',
    contre: 'Fini les publicités déguisées à 50 € qu\'on ne touche jamais.',
  },
  {
    icon: BookOpen,
    eyebrow: 'Notre entraînement',
    title: 'Préparation gratuite, illimitée',
    body: 'Dès votre réservation, accès complet au module d\'entraînement en ligne. Familiarisez-vous avec les 6 épreuves, autant de fois que nécessaire. Inclus.',
    contre: 'Pas un "bonus" caché derrière une option payante.',
  },
  {
    icon: ShieldCheck,
    eyebrow: 'Nos praticiens',
    title: 'Sélection rigoureuse, qualité homogène',
    body: 'Chaque psychologue est vérifié individuellement : numéro ADELI, diplômes, formations spécifiques, casier judiciaire. La qualité est identique du nord au sud.',
    contre: 'Pas un "réseau de 600 centres" hétérogène où on tombe parfois sur un mauvais.',
  },
];

export default function PourquoiAACC() {
  return (
    <section className="py-24 lg:py-32 bg-cream-50">
      <div className="container-custom">
        <div className="grid lg:grid-cols-12 gap-8 mb-16">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow mb-6">Pourquoi nous choisir</p>
            <h2 className="font-display font-light text-display-lg text-balance">
              Quatre engagements
              <em className="text-navy-600"> tenus, vérifiables, opposables</em>.
            </h2>
          </Reveal>
          <Reveal delay={150} className="lg:col-span-4 lg:col-start-9">
            <p className="text-ink/70 text-lg leading-relaxed">
              Le test psychotechnique est obligatoire. Cela ne justifie pas qu'il soit subi.
              Notre rôle : que vous l'abordiez sereinement, en confiance, sans mauvaise surprise.
            </p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-ink/10">
          {points.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <div className="bg-cream p-10 lg:p-12 h-full hover:bg-navy-50/40 transition-colors duration-500 group">
                <div className="flex items-start justify-between mb-10">
                  <p className="text-xs uppercase tracking-[0.2em] text-navy-700 font-mono">
                    {p.eyebrow}
                  </p>
                  <div className="w-12 h-12 rounded-full bg-navy-50 border border-navy-100 flex items-center justify-center group-hover:bg-navy-600 transition-colors">
                    <p.icon className="w-5 h-5 text-navy-700 group-hover:text-cream transition-colors" />
                  </div>
                </div>
                <h3 className="font-display text-2xl lg:text-3xl mb-4 text-balance leading-tight">
                  {p.title}
                </h3>
                <p className="text-ink/75 leading-relaxed mb-4">{p.body}</p>
                <p className="text-sm text-ink/55 italic border-l-2 border-navy-300 pl-4">
                  {p.contre}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
