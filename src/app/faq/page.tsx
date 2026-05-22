'use client';

import { useState } from 'react';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { Plus, Minus, ArrowUpRight, Search } from 'lucide-react';

const categories = [
  {
    name: 'L\'association',
    items: [
      { q: 'Qu\'est-ce que l\'AACC ?', a: 'AACC (Association pour l\'Action d\'une Conduite Citoyenne) est une association loi 1901 fondée en 2009 à Melun. Nous organisons les tests psychotechniques nécessaires à la récupération du permis de conduire partout en France.' },
      { q: 'Êtes-vous une société commerciale ?', a: 'Non. AACC est une association loi 1901 sans but lucratif au sens du droit commercial. Une partie des bénéfices est reversée à des actions de prévention et de sécurité routière.' },
      { q: 'Comment vérifiez-vous les psychologues ?', a: 'Chaque praticien fournit son numéro ADELI, ses diplômes, et atteste d\'une formation spécifique à l\'évaluation des conducteurs. Le casier judiciaire est également contrôlé à l\'inscription au réseau.' },
    ],
  },
  {
    name: 'Réservation et tarifs',
    items: [
      { q: 'Comment réserver mon test ?', a: 'Saisissez votre ville ou code postal sur la page d\'accueil, comparez les psychologues près de chez vous, puis contactez directement le praticien choisi (téléphone ou e-mail) pour réserver un créneau.' },
      { q: 'Combien coûte un test psychotechnique ?', a: 'Les tarifs varient de 80 à 120 € selon le département et le psychologue. Tous les prix sont visibles dans les profils des praticiens, sans frais cachés.' },
      { q: 'Le paiement se fait-il en ligne ?', a: 'Le paiement est effectué directement auprès du psychologue, lors du rendez-vous ou en amont selon ses modalités. AACC ne perçoit aucune commission visible sur la transaction.' },
      { q: 'Puis-je annuler mon rendez-vous ?', a: 'Oui, généralement gratuitement jusqu\'à 48h avant. Contactez directement le psychologue pour annuler ou décaler.' },
    ],
  },
  {
    name: 'Le test',
    items: [
      { q: 'Combien de temps dure le test ?', a: 'Environ 40 à 45 minutes : un entretien individuel de 10–15 minutes avec le psychologue, suivi des épreuves sur ordinateur.' },
      { q: 'Que dois-je apporter ?', a: 'Une pièce d\'identité, le mail de confirmation du rendez-vous, vos lunettes ou lentilles si vous en portez. Aucune révision théorique n\'est nécessaire.' },
      { q: 'Quand reçois-je mon résultat ?', a: 'Le résultat est remis par le psychologue à la fin du rendez-vous, le jour même. Le document officiel est valable 6 mois.' },
      { q: 'Que faire si j\'échoue ?', a: 'Le taux de réussite est de 99 %. En cas d\'échec, une contre-visite payante est généralement proposée par le psychologue. Le module d\'entraînement gratuit aide à éviter ce scénario.' },
      { q: 'L\'entraînement gratuit, c\'est vraiment gratuit ?', a: 'Oui. Dès votre réservation, accès illimité à la plateforme d\'entraînement. Pas de surcoût, pas d\'upsell.' },
    ],
  },
  {
    name: 'Démarches',
    items: [
      { q: 'Dois-je faire le test avant ou après la visite médicale ?', a: 'Avant. Le résultat du test psychotechnique est exigé lors de la visite médicale (chez un médecin agréé ou en commission médicale).' },
      { q: 'Puis-je passer le test dans un autre département ?', a: 'Oui, le résultat a une portée nationale. Choisissez le centre le plus pratique pour vous, peu importe sa localisation.' },
      { q: 'Combien de temps avant ma visite médicale dois-je passer le test ?', a: 'Le test doit dater de moins de 6 mois au moment de la visite médicale ET au moment du dépôt du dossier en préfecture. Anticipez d\'environ 1 à 2 mois.' },
      { q: 'Suis-je obligé de repasser code et conduite ?', a: 'Cela dépend de votre situation. En cas d\'annulation, oui dans la plupart des cas. En cas d\'invalidation, cela dépend de l\'ancienneté de votre permis. En cas de suspension, en principe non.' },
    ],
  },
];

export default function FAQPage() {
  const [open, setOpen] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: categories.flatMap((c) =>
      c.items.map((i) => ({
        '@type': 'Question',
        name: i.q,
        acceptedAnswer: { '@type': 'Answer', text: i.a },
      }))
    ),
  };

  const filtered = categories
    .map((cat) => ({
      ...cat,
      items: cat.items.filter(
        (i) => i.q.toLowerCase().includes(search.toLowerCase()) ||
          i.a.toLowerCase().includes(search.toLowerCase())
      ),
    }))
    .filter((c) => c.items.length > 0);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <section className="pt-12 lg:pt-20 pb-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-amber-100/40 blur-3xl rounded-full -translate-y-1/3" />
        <div className="container-custom relative">
          <Reveal>
            <p className="eyebrow mb-6">Centre d'aide</p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display font-light text-display-xl text-balance max-w-4xl">
              Vos questions,
              <em className="text-navy-600"> nos réponses</em>.
            </h1>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-12 max-w-2xl">
              <div className="relative">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-ink/40" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Rechercher dans la FAQ…"
                  className="w-full pl-14 pr-6 py-4 bg-cream-50 border border-ink/10 rounded-full text-base focus:border-navy-400 focus:outline-none focus:ring-4 focus:ring-navy-100 transition-all"
                  aria-label="Rechercher dans la FAQ"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 bg-cream-50">
        <div className="container-custom space-y-16">
          {filtered.length === 0 && (
            <p className="text-center text-ink/60 italic py-12">Aucune question ne correspond à votre recherche.</p>
          )}
          {filtered.map((cat, ci) => (
            <Reveal key={cat.name} delay={ci * 80}>
              <div>
                <h2 className="font-display text-3xl mb-8 flex items-baseline gap-4">
                  <span className="font-mono text-sm text-navy-700 uppercase tracking-wider">0{ci + 1}</span>
                  {cat.name}
                </h2>
                <div className="space-y-3">
                  {cat.items.map((f) => {
                    const id = `${cat.name}-${f.q}`;
                    const isOpen = open === id;
                    return (
                      <details
                        key={id}
                        className="bg-cream rounded-2xl border border-ink/8 hover:border-ink/15 transition-colors overflow-hidden group"
                        open={isOpen}
                      >
                        <summary
                          onClick={(e) => { e.preventDefault(); setOpen(isOpen ? null : id); }}
                          className="cursor-pointer list-none p-6 flex items-start justify-between gap-4 hover:bg-navy-50/40 transition-colors"
                        >
                          <h3 className="font-display text-lg lg:text-xl text-balance leading-snug pr-4">{f.q}</h3>
                          <span className="shrink-0 mt-1 w-8 h-8 rounded-full border border-ink/15 flex items-center justify-center group-open:bg-ink group-open:text-cream group-open:border-ink transition-colors">
                            {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                          </span>
                        </summary>
                        <div className="px-6 pb-6 text-ink/75 leading-relaxed border-t border-ink/8 pt-6">{f.a}</div>
                      </details>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-20 bg-navy-600 text-cream">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <h2 className="font-display font-light text-display-md text-balance">
                Vous ne trouvez pas votre réponse ?
              </h2>
              <p className="text-cream/80 mt-4 max-w-xl">Notre équipe vous répond rapidement.</p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3">
              <a href="tel:0950076029" className="bg-ink text-cream rounded-full px-8 py-5 hover:bg-ink/90 transition-all inline-flex items-center justify-between gap-3 group">
                <span>09 50 07 60 29</span>
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:rotate-45" />
              </a>
              <Link href="/contact" className="border-2 border-cream/40 hover:border-cream text-cream rounded-full px-8 py-5 transition-all inline-flex items-center justify-between gap-3">
                <span>Nous écrire</span>
                <ArrowUpRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
