import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { ArrowUpRight, CheckCircle2, Users, TrendingUp, Shield } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Devenir psychologue partenaire — AACC',
  description:
    "Vous êtes psychologue diplômé d'État inscrit ADELI ? Rejoignez le réseau AACC. Plateforme associative, conditions transparentes, vrai partenariat.",
  alternates: { canonical: 'https://www.aacc77.fr/devenir-partenaire' },
};

const benefits = [
  { icon: Users, title: 'Un réseau vivant', body: 'Rejoignez plus de 500 psychologues partenaires dans toute la France. Échanges, formations continues, journées thématiques.' },
  { icon: TrendingUp, title: 'Une activité régulière', body: 'Les rendez-vous arrivent automatiquement via la plateforme. Vous gardez le contrôle de votre planning.' },
  { icon: Shield, title: 'Une rétribution juste', body: 'Modèle associatif transparent. Pas d\'opacité sur les commissions, pas de pression commerciale.' },
  { icon: CheckCircle2, title: 'Un logiciel pensé pour vous', body: 'Plateforme intuitive, dossiers sécurisés, comptes-rendus pré-remplis. Vous gagnez du temps.' },
];

export default function DevenirPartenairePage() {
  return (
    <>
      <section className="pt-12 lg:pt-20 pb-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-100/40 blur-3xl rounded-full -translate-y-1/3" />
        <div className="container-custom relative">
          <Reveal>
            <p className="eyebrow mb-6">Vous êtes psychologue ?</p>
          </Reveal>
          <div className="grid lg:grid-cols-12 gap-12">
            <Reveal delay={100} className="lg:col-span-8">
              <h1 className="font-display font-light text-display-xl text-balance">
                Rejoignez un réseau
                <br />
                <em className="text-navy-600">qui vous ressemble</em>.
              </h1>
            </Reveal>
            <Reveal delay={250} className="lg:col-span-4 lg:pt-12">
              <p className="text-ink/75 text-lg leading-relaxed">
                Inscrits ADELI, formés à l'évaluation des conducteurs, vous cherchez un partenaire
                <strong className="text-ink"> sérieux et humain</strong> ?
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-cream-50">
        <div className="container-custom">
          <Reveal>
            <p className="eyebrow mb-6">Pourquoi nous rejoindre</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-display font-light text-display-md text-balance max-w-3xl mb-16">
              Quatre raisons,
              <em className="text-navy-600"> et autant d'engagements</em>.
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6">
            {benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 100}>
                <div className="bg-cream rounded-3xl p-10 border border-ink/8 h-full hover:border-navy-300 transition-colors group">
                  <div className="flex items-start justify-between mb-8">
                    <div className="w-14 h-14 rounded-2xl bg-navy-100 flex items-center justify-center group-hover:bg-navy-600 transition-colors">
                      <b.icon className="w-6 h-6 text-navy-700 group-hover:text-cream transition-colors" />
                    </div>
                    <span className="font-mono text-sm text-ink/30">0{i + 1}</span>
                  </div>
                  <h3 className="font-display text-2xl mb-3">{b.title}</h3>
                  <p className="text-ink/70 leading-relaxed">{b.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-ink text-cream">
        <div className="container-custom">
          <Reveal>
            <p className="eyebrow eyebrow-light text-cream/50 mb-6">Le processus</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-display font-light text-display-md text-balance leading-tight mb-16 max-w-3xl">
              Trois étapes
              <em className="text-amber-300"> pour commencer</em>.
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-px bg-cream/10">
            {[
              { n: '01', t: 'Vérification', d: 'Nous validons votre numéro ADELI, vos diplômes et formations. Réponse sous 48h.' },
              { n: '02', t: 'Onboarding', d: 'Accès à la plateforme, formation au logiciel (1h), création de votre fiche publique.' },
              { n: '03', t: 'Premiers RDV', d: 'Les candidats prennent rendez-vous via AACC. Vous gérez votre agenda librement.' },
            ].map((s) => (
              <div key={s.n} className="bg-ink p-10">
                <p className="font-display italic text-5xl text-amber-300 mb-6">{s.n}</p>
                <h3 className="font-display text-2xl mb-3">{s.t}</h3>
                <p className="text-cream/75 leading-relaxed text-sm">{s.d}</p>
              </div>
            ))}
          </div>

          <Reveal delay={400}>
            <div className="mt-16 flex flex-wrap gap-4">
              <a href="mailto:psycho@aacc77.fr" className="btn-ember">
                Candidater
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a href="tel:0950076029" className="inline-flex items-center gap-2 px-7 py-4 border border-cream/25 rounded-full hover:bg-cream/5 transition-colors">
                Parler à un référent
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
