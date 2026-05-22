'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X, Phone, Search, ChevronDown } from 'lucide-react';
import Logo from './Logo';

const navItems = [
  {
    label: 'Le test',
    href: '/test-psychotechnique',
    submenu: [
      { label: 'Déroulement du test', href: '/test-psychotechnique' },
      { label: 'Tarifs', href: '/tarifs' },
      { label: 'Entraînement gratuit', href: '/entrainement' },
      { label: 'Préparation', href: '/test-psychotechnique#preparation' },
    ],
  },
  {
    label: 'Démarches',
    href: '/demarches',
    submenu: [
      { label: 'Suspension de permis', href: '/demarches/suspension' },
      { label: 'Annulation de permis', href: '/demarches/annulation' },
      { label: 'Invalidation (lettre 48SI)', href: '/demarches/invalidation' },
      { label: 'Visite médicale', href: '/demarches/visite-medicale' },
    ],
  },
  {
    label: 'Trouver un centre',
    href: '/psychologues',
    submenu: [
      { label: 'Rechercher par ville', href: '/psychologues' },
      { label: 'Par département', href: '/departements' },
      { label: 'Devenir partenaire', href: '/devenir-partenaire' },
    ],
  },
  {
    label: 'Association',
    href: '/a-propos',
    submenu: [
      { label: 'Qui sommes-nous', href: '/a-propos' },
      { label: 'Notre engagement', href: '/a-propos#engagement' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className="bg-ink text-cream text-xs">
        <div className="container-custom flex items-center justify-between py-2.5">
          <p className="hidden sm:flex items-center gap-2">
            <span className="text-navy-400">●</span>
            <span className="opacity-80">Association loi 1901 — depuis 2009</span>
          </p>
          <p className="sm:hidden flex items-center gap-2">
            <span className="text-navy-400">●</span>
            <span className="opacity-80">Asso. loi 1901</span>
          </p>
          <div className="flex items-center gap-4">
            <a href="tel:0950076029" className="inline-flex items-center gap-1.5 hover:text-amber-300 transition-colors">
              <Phone className="w-3.5 h-3.5" />
              <span className="font-mono tracking-tight">09 50 07 60 29</span>
            </a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-cream/90 backdrop-blur-md border-b border-ink/8 shadow-sm' : 'bg-cream'
        }`}
      >
        <div className="container-custom flex items-center justify-between py-4 lg:py-5">
          <Logo />

          <nav className="hidden lg:flex items-center gap-1" aria-label="Navigation principale">
            {navItems.map((item) => (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setOpenSubmenu(item.label)}
                onMouseLeave={() => setOpenSubmenu(null)}
              >
                <Link
                  href={item.href}
                  className="relative px-4 py-2 text-sm tracking-tight text-ink/85 hover:text-ink transition-colors inline-flex items-center gap-1 group"
                >
                  {item.label}
                  <ChevronDown className="w-3 h-3 opacity-50 transition-transform group-hover:rotate-180" />
                  <span className="absolute left-4 right-4 bottom-1 h-px bg-navy-600 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                </Link>
                {item.submenu && openSubmenu === item.label && (
                  <div className="absolute top-full left-0 pt-2 min-w-[240px]">
                    <div className="bg-cream rounded-2xl shadow-2xl shadow-ink/10 border border-ink/8 p-2">
                      {item.submenu.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className="block px-4 py-2.5 text-sm hover:bg-navy-50 rounded-xl transition-colors text-ink/85 hover:text-navy-700"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Link href="/psychologues" className="btn-ember text-sm py-3 px-5">
              <Search className="w-4 h-4" />
              Réserver un test
            </Link>
          </div>

          <button
            className="lg:hidden p-2 -mr-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-ink/10 bg-cream max-h-[calc(100vh-80px)] overflow-y-auto">
            <div className="container-custom py-6 flex flex-col gap-1">
              {navItems.map((item) => (
                <div key={item.href} className="border-b border-ink/8 py-2">
                  <Link
                    href={item.href}
                    className="py-2 text-base font-medium block"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                  {item.submenu && (
                    <div className="ml-3 mt-1 mb-2 flex flex-col gap-1">
                      {item.submenu.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className="py-1.5 text-sm text-ink/70"
                          onClick={() => setMobileOpen(false)}
                        >
                          → {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link
                href="/psychologues"
                className="btn-ember mt-4 justify-center"
                onClick={() => setMobileOpen(false)}
              >
                <Search className="w-4 h-4" />
                Réserver un test
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
