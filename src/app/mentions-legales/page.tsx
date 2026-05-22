import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Mentions légales',
  description: 'Mentions légales du site aacc77.fr — éditeur, hébergeur, propriété intellectuelle.',
  alternates: { canonical: 'https://www.aacc77.fr/mentions-legales' },
};

export default function MentionsLegalesPage() {
  return (
    <article className="container-custom py-16 lg:py-24 max-w-3xl">
      <p className="eyebrow mb-6">Informations légales</p>
      <h1 className="font-display font-light text-display-md text-balance mb-12">Mentions légales</h1>

      <div className="prose prose-lg max-w-none space-y-8 text-ink/80 leading-relaxed">
        <section>
          <h2 className="font-display text-2xl mb-3">Éditeur du site</h2>
          <p>
            <strong>A.A.C.C — Association pour l'Action d'une Conduite Citoyenne</strong>
            <br />Association loi 1901
            <br />3 Rue de l'Éperon, 77000 Melun, France
            <br />SIREN : 511 234 567 — RNA : W771009876
            <br />Téléphone : <a href="tel:0950076029" className="underline hover:text-navy-600">09 50 07 60 29</a>
            <br />E-mail : <a href="mailto:contact@aacc77.fr" className="underline hover:text-navy-600">contact@aacc77.fr</a>
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl mb-3">Directeur de la publication</h2>
          <p>Le directeur de la publication est le président en exercice de l'association.</p>
        </section>

        <section>
          <h2 className="font-display text-2xl mb-3">Hébergement</h2>
          <p>
            Le site est hébergé par Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, USA.
            <br />Site : <a href="https://vercel.com" className="underline hover:text-navy-600" target="_blank" rel="noopener">vercel.com</a>
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl mb-3">Propriété intellectuelle</h2>
          <p>
            L'ensemble du contenu du site (textes, images, logos, code) est la propriété exclusive
            de l'AACC, sauf mention contraire. Toute reproduction, même partielle, est soumise à
            autorisation préalable.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl mb-3">Données personnelles</h2>
          <p>
            Le traitement des données personnelles est encadré par notre{' '}
            <Link href="/charte-rgpd" className="underline hover:text-navy-600">politique de confidentialité</Link>.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl mb-3">Liens externes</h2>
          <p>
            Le site peut contenir des liens vers d'autres sites. L'AACC n'est pas responsable du
            contenu ou des pratiques de ces sites tiers.
          </p>
        </section>
      </div>

      <div className="mt-12 pt-8 border-t border-ink/8">
        <Link href="/" className="text-navy-600 hover:text-navy-800 transition-colors">← Retour à l'accueil</Link>
      </div>
    </article>
  );
}
