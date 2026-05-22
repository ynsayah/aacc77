'use client';

import Link from 'next/link';
import Reveal from '../Reveal';
import { ArrowUpRight, Phone } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="py-24 lg:py-32 bg-navy-600 text-cream relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #F6F2E9 1px, transparent 1px), linear-gradient(to bottom, #F6F2E9 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
      <div className="absolute inset-0 grain-overlay pointer-events-none opacity-50" />

      <div className="container-custom relative">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <Reveal className="lg:col-span-8">
            <p className="eyebrow eyebrow-light text-cream/60 mb-6">C'est le moment</p>
            <h2 className="font-display font-light text-display-xl text-balance leading-[0.95]">
              Reprenez le volant.
              <br />
              <em className="italic">Sereinement.</em>
            </h2>
          </Reveal>

          <Reveal delay={200} className="lg:col-span-4 flex flex-col gap-4">
            <Link
              href="/psychologues"
              className="bg-amber-500 hover:bg-amber-400 text-ink rounded-full px-8 py-5 font-medium tracking-tight transition-all hover:shadow-2xl hover:shadow-amber-500/30 inline-flex items-center justify-between group"
            >
              <span>Trouver mon centre</span>
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:rotate-45" />
            </Link>
            <a
              href="tel:0950076029"
              className="border-2 border-cream/40 hover:border-cream hover:bg-cream/5 text-cream rounded-full px-8 py-5 font-medium tracking-tight transition-all inline-flex items-center justify-between"
            >
              <span>09 50 07 60 29</span>
              <Phone className="w-5 h-5" />
            </a>
            <p className="text-cream/70 text-sm mt-2">
              Une question avant de réserver ? Appelez-nous. Lun–Ven, 9h–18h.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
