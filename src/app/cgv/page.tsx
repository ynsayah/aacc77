import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Conditions Générales de Vente',
  description: 'CGV applicables aux tests psychotechniques proposés par AACC : commande, paiement, annulation, droit de rétractation.',
  alternates: { canonical: 'https://www.aacc77.fr/cgv' },
};

export default function CGVPage() {
  return (
    <article className="container-custom py-16 lg:py-24 max-w-3xl">
      <p className="eyebrow mb-6">Conditions générales de vente</p>
      <h1 className="font-display font-light text-display-md text-balance mb-12">CGV</h1>

      <div className="prose prose-lg max-w-none space-y-8 text-ink/80 leading-relaxed">
        <section>
          <h2 className="font-display text-2xl mb-3">Article 1 — Objet</h2>
          <p>
            Les présentes Conditions Générales de Vente (CGV) régissent les relations entre l'AACC,
            association loi 1901 sise 3 Rue de l'Éperon à Melun (77000), et toute personne physique
            réservant un test psychotechnique via aacc77.fr.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl mb-3">Article 2 — Prix</h2>
          <p>
            Les tarifs des tests psychotechniques sont indiqués en euros toutes taxes comprises. Ils
            varient de 80 à 120 € selon le département et le psychologue partenaire choisi. Le prix
            applicable est celui affiché lors de la réservation, sans frais cachés.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl mb-3">Article 3 — Paiement</h2>
          <p>
            Le paiement s'effectue directement auprès du psychologue choisi, lors du rendez-vous ou en
            amont selon ses modalités. AACC n'intervient pas dans la transaction financière.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl mb-3">Article 4 — Annulation et report</h2>
          <p>
            Le candidat peut annuler ou reporter son rendez-vous gratuitement jusqu'à 48 heures avant
            la date prévue. Au-delà, une retenue peut s'appliquer selon les conditions du psychologue.
            En cas de non-présentation, le montant total peut être dû.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl mb-3">Article 5 — Droit de rétractation</h2>
          <p>
            Conformément à l'article L.221-18 du Code de la consommation, le candidat dispose d'un
            délai de 14 jours pour exercer son droit de rétractation, sauf si le rendez-vous a été
            consommé dans ce délai.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl mb-3">Article 6 — Service du test psychotechnique</h2>
          <p>
            Le test psychotechnique est réalisé par un psychologue diplômé d'État inscrit ADELI,
            partenaire de l'AACC. Sa durée est d'environ 40 à 45 minutes. Le résultat est remis le
            jour même et est valable 6 mois.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl mb-3">Article 7 — Réclamations</h2>
          <p>
            Toute réclamation doit être adressée par écrit à : <a href="mailto:contact@aacc77.fr" className="underline hover:text-navy-600">contact@aacc77.fr</a> ou par courrier au siège de l'association.
            Une réponse vous sera apportée sous 14 jours ouvrés.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl mb-3">Article 8 — Médiation</h2>
          <p>
            En cas de litige non résolu, vous pouvez recourir gratuitement au service de médiation
            de la consommation. La plateforme européenne de règlement des litiges en ligne est
            accessible à l'adresse : <a href="https://ec.europa.eu/consumers/odr" className="underline hover:text-navy-600" target="_blank" rel="noopener">ec.europa.eu/consumers/odr</a>.
          </p>
        </section>
      </div>

      <div className="mt-12 pt-8 border-t border-ink/8">
        <Link href="/" className="text-navy-600 hover:text-navy-800 transition-colors">← Retour à l'accueil</Link>
      </div>
    </article>
  );
}
