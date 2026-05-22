'use client';

import { useState } from 'react';
import Reveal from '@/components/Reveal';
import { ArrowUpRight, Send } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({
    nom: '', prenom: '', telephone: '', email: '',
    sujet: 'Trouver un psychologue', message: '',
  });
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <section className="pt-12 lg:pt-20 pb-16 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-amber-100/40 blur-3xl rounded-full -translate-y-1/3" />
        <div className="container-custom relative">
          <Reveal>
            <p className="eyebrow mb-6">Contact</p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display font-light text-display-xl text-balance max-w-5xl">
              Posez votre question,
              <br />
              <em className="text-navy-600">on vous répond</em>.
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-cream-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-12">
            <Reveal className="lg:col-span-4">
              <div className="space-y-8 sticky top-32">
                <div>
                  <p className="eyebrow mb-3">Téléphone</p>
                  <a href="tel:0950076029" className="font-display text-3xl hover:text-navy-700 transition-colors block">09 50 07 60 29</a>
                  <p className="text-sm text-ink/60 mt-1">Lun–Ven, 9h–18h</p>
                </div>
                <div>
                  <p className="eyebrow mb-3">E-mail</p>
                  <a href="mailto:contact@aacc77.fr" className="font-display text-2xl hover:text-navy-700 transition-colors block break-all">contact@aacc77.fr</a>
                </div>
                <div>
                  <p className="eyebrow mb-3">Adresse</p>
                  <p className="font-display text-xl leading-tight">
                    A.A.C.C — Association loi 1901<br />
                    3 Rue de l'Éperon<br />
                    77000 Melun
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={200} className="lg:col-span-8">
              {sent ? (
                <div className="bg-cream rounded-3xl border border-navy-300 p-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-navy-100 mx-auto flex items-center justify-center mb-6">
                    <Send className="w-7 h-7 text-navy-700" />
                  </div>
                  <h2 className="font-display text-3xl mb-4">Message envoyé !</h2>
                  <p className="text-ink/70 max-w-md mx-auto">Nous revenons vers vous sous 24h ouvrées. Merci.</p>
                </div>
              ) : (
                <form onSubmit={submit} className="bg-cream rounded-3xl border border-ink/8 p-8 lg:p-10 space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Prénom *</label>
                      <input type="text" required value={form.prenom} onChange={(e) => setForm({ ...form, prenom: e.target.value })} className="w-full px-4 py-3 bg-cream-50 border border-ink/10 rounded-xl focus:border-navy-400 focus:outline-none focus:ring-4 focus:ring-navy-100 transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Nom *</label>
                      <input type="text" required value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} className="w-full px-4 py-3 bg-cream-50 border border-ink/10 rounded-xl focus:border-navy-400 focus:outline-none focus:ring-4 focus:ring-navy-100 transition-all" />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Téléphone *</label>
                      <input type="tel" required value={form.telephone} onChange={(e) => setForm({ ...form, telephone: e.target.value })} className="w-full px-4 py-3 bg-cream-50 border border-ink/10 rounded-xl focus:border-navy-400 focus:outline-none focus:ring-4 focus:ring-navy-100 transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">E-mail *</label>
                      <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 bg-cream-50 border border-ink/10 rounded-xl focus:border-navy-400 focus:outline-none focus:ring-4 focus:ring-navy-100 transition-all" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Sujet</label>
                    <select value={form.sujet} onChange={(e) => setForm({ ...form, sujet: e.target.value })} className="w-full px-4 py-3 bg-cream-50 border border-ink/10 rounded-xl focus:border-navy-400 focus:outline-none focus:ring-4 focus:ring-navy-100 transition-all">
                      <option>Trouver un psychologue</option>
                      <option>Question sur le test</option>
                      <option>Annulation / report de RDV</option>
                      <option>Démarches préfecture</option>
                      <option>Devenir partenaire</option>
                      <option>Autre</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Votre message *</label>
                    <textarea required rows={6} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-3 bg-cream-50 border border-ink/10 rounded-xl focus:border-navy-400 focus:outline-none focus:ring-4 focus:ring-navy-100 transition-all resize-none" />
                  </div>
                  <p className="text-xs text-ink/55 leading-relaxed">
                    Vos données sont traitées conformément à notre <a href="/charte-rgpd" className="underline hover:text-navy-700">politique de confidentialité</a>.
                  </p>
                  <button type="submit" className="btn-ember">Envoyer<ArrowUpRight className="w-4 h-4" /></button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
