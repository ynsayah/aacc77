import Link from 'next/link';
import Logo from './Logo';
import { Phone, MapPin, Mail, ArrowUpRight, Clock } from 'lucide-react';

const cols = [
  {
    title: 'Le test psychotechnique',
    links: [
      { label: 'Comprendre le test', href: '/test-psychotechnique' },
      { label: 'Tarifs', href: '/tarifs' },
      { label: 'Entraînement gratuit', href: '/entrainement' },
      { label: 'Préparation', href: '/test-psychotechnique#preparation' },
    ],
  },
  {
    title: 'Démarches',
    links: [
      { label: 'Suspension', href: '/demarches/suspension' },
      { label: 'Annulation', href: '/demarches/annulation' },
      { label: 'Invalidation (48SI)', href: '/demarches/invalidation' },
      { label: 'Visite médicale', href: '/demarches/visite-medicale' },
    ],
  },
  {
    title: 'Réserver',
    links: [
      { label: 'Rechercher un centre', href: '/psychologues' },
      { label: 'Par département', href: '/departements' },
      { label: 'Devenir partenaire', href: '/devenir-partenaire' },
    ],
  },
  {
    title: 'Association',
    links: [
      { label: 'Qui sommes-nous', href: '/a-propos' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-cream relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 15% 100%, #FFAA00 0%, transparent 40%), radial-gradient(circle at 85% 0%, #8ABC2A 0%, transparent 40%), radial-gradient(circle at 50% 50%, #061266 0%, transparent 50%)',
        }}
      />

      <div className="container-custom py-20 lg:py-24 relative">
        {/* CTA banner */}
        <div className="border-b border-cream/10 pb-16 mb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-end">
            <div>
              <p className="eyebrow eyebrow-light text-cream/50 mb-6">Démarrer maintenant</p>
              <h2 className="font-display text-display-md text-balance">
                Prêt à passer
                <br />
                <em className="font-light italic">votre test ?</em>
              </h2>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 lg:justify-end">
              <Link href="/psychologues" className="btn-ember">
                Trouver un centre
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a
                href="tel:0950076029"
                className="inline-flex items-center gap-2 px-7 py-4 border border-cream/25 rounded-full hover:bg-cream/5 transition-colors text-cream"
              >
                <Phone className="w-4 h-4" />
                09 50 07 60 29
              </a>
            </div>
          </div>
        </div>

        {/* Colonnes */}
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <Logo invert />
            <p className="text-cream/70 mt-6 max-w-xs leading-relaxed text-sm">
              A.A.C.C — Association pour l'Action d'une Conduite Citoyenne. Association loi 1901
              créée en 2009. Une partie des bénéfices reversée à la sécurité routière.
            </p>
            <div className="mt-8 space-y-3 text-sm text-cream/70">
              <p className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>3 Rue de l'Éperon, 77000 Melun</span>
              </p>
              <a href="tel:0950076029" className="flex items-center gap-3 hover:text-amber-300 transition-colors">
                <Phone className="w-4 h-4 shrink-0" />
                <span className="font-mono">09 50 07 60 29</span>
              </a>
              <a href="mailto:contact@aacc77.fr" className="flex items-center gap-3 hover:text-amber-300 transition-colors">
                <Mail className="w-4 h-4 shrink-0" />
                <span>contact@aacc77.fr</span>
              </a>
              <p className="flex items-start gap-3 text-cream/55">
                <Clock className="w-4 h-4 mt-0.5 shrink-0" />
                <span>Lun–Ven · 9h–18h</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {cols.map((col) => (
              <div key={col.title}>
                <h3 className="text-xs uppercase tracking-[0.18em] font-medium text-cream/50 mb-5">
                  {col.title}
                </h3>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-cream/85 hover:text-amber-300 transition-colors inline-flex items-center gap-1 group"
                      >
                        {link.label}
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-cream/10 mt-16 pt-8 flex flex-col md:flex-row gap-4 justify-between items-start md:items-center text-xs text-cream/50">
          <p>© {new Date().getFullYear()} A.A.C.C — Association loi 1901. Tous droits réservés.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/mentions-legales" className="hover:text-cream transition-colors">Mentions légales</Link>
            <Link href="/cgv" className="hover:text-cream transition-colors">CGV</Link>
            <Link href="/charte-rgpd" className="hover:text-cream transition-colors">Confidentialité</Link>
            <Link href="/sitemap.xml" className="hover:text-cream transition-colors">Plan du site</Link>
          </div>
        </div>
      </div>

      {/* Display name footer */}
      <div className="overflow-hidden border-t border-cream/10">
        <div className="container-custom py-8">
          <p className="font-display italic text-cream/15 text-[clamp(2.5rem,9vw,8rem)] leading-none tracking-tighter text-center whitespace-nowrap">
            Conduite · Citoyenne · Confiance
          </p>
        </div>
      </div>
    </footer>
  );
}
