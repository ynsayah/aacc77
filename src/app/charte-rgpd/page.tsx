import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Politique de confidentialité — RGPD',
  description: "Politique de confidentialité d'AACC : collecte, utilisation, conservation et droits sur vos données personnelles, conformément au RGPD.",
  alternates: { canonical: 'https://www.aacc77.fr/charte-rgpd' },
};

export default function RGPDPage() {
  return (
    <article className="container-custom py-16 lg:py-24 max-w-3xl">
      <p className="eyebrow mb-6">Confidentialité — RGPD</p>
      <h1 className="font-display font-light text-display-md text-balance mb-12">Politique de confidentialité</h1>

      <div className="prose prose-lg max-w-none space-y-8 text-ink/80 leading-relaxed">
        <section>
          <h2 className="font-display text-2xl mb-3">Responsable du traitement</h2>
          <p>
            Le responsable du traitement de vos données est l'AACC, association loi 1901, dont le
            siège est situé 3 Rue de l'Éperon, 77000 Melun. Contact :{' '}
            <a href="mailto:dpo@aacc77.fr" className="underline hover:text-navy-600">dpo@aacc77.fr</a>.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl mb-3">Données collectées</h2>
          <p>Lors de votre inscription à un test psychotechnique, nous collectons :</p>
          <ul className="list-disc ml-6 space-y-2">
            <li>Identité : nom, prénom, date de naissance</li>
            <li>Coordonnées : adresse postale, e-mail, téléphone</li>
            <li>Documents : pièce d'identité, arrêté de suspension, lettre 48SI</li>
            <li>Résultats : résultat de votre test psychotechnique</li>
            <li>Données techniques de navigation (anonymisées)</li>
          </ul>
          <p>
            Les données de paiement sont collectées et conservées par les psychologues partenaires,
            en tant que responsables de traitement distincts.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl mb-3">Finalités du traitement</h2>
          <p>
            Vos données sont utilisées pour : la gestion de votre rendez-vous, la transmission du
            résultat du test, la conservation légale de vos résultats (6 mois), le respect de nos
            obligations légales et réglementaires.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl mb-3">Base légale</h2>
          <p>
            Le traitement repose sur l'exécution du contrat (la prestation du test psychotechnique)
            et sur des obligations légales (conservation des résultats).
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl mb-3">Durée de conservation</h2>
          <p>
            Les données relatives au test sont conservées 6 mois après sa passation, durée légale
            de validité du résultat. Les données comptables sont conservées 10 ans, conformément
            au Code de commerce. Les données de navigation sont anonymisées sous 13 mois.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl mb-3">Vos droits</h2>
          <p>Conformément au RGPD et à la loi Informatique et Libertés, vous disposez des droits suivants :</p>
          <ul className="list-disc ml-6 space-y-2">
            <li>Droit d'accès à vos données</li>
            <li>Droit de rectification</li>
            <li>Droit à l'effacement (sous conditions légales)</li>
            <li>Droit à la limitation du traitement</li>
            <li>Droit à la portabilité</li>
            <li>Droit d'opposition</li>
          </ul>
          <p className="mt-4">
            Pour exercer vos droits, écrivez à{' '}
            <a href="mailto:dpo@aacc77.fr" className="underline hover:text-navy-600">dpo@aacc77.fr</a>{' '}
            en joignant un justificatif d'identité.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl mb-3">Cookies</h2>
          <p>
            Nous utilisons uniquement des cookies strictement nécessaires au fonctionnement du site.
            Aucun cookie publicitaire ou de profilage n'est déposé sans votre consentement.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl mb-3">Réclamation</h2>
          <p>
            Vous pouvez introduire une réclamation auprès de la CNIL (Commission Nationale de
            l'Informatique et des Libertés) à l'adresse <a href="https://www.cnil.fr" className="underline hover:text-navy-600" target="_blank" rel="noopener">cnil.fr</a>.
          </p>
        </section>
      </div>

      <div className="mt-12 pt-8 border-t border-ink/8">
        <Link href="/" className="text-navy-600 hover:text-navy-800 transition-colors">← Retour à l'accueil</Link>
      </div>
    </article>
  );
}
