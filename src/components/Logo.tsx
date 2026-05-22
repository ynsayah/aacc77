import Link from 'next/link';
import Image from 'next/image';

export default function Logo({ className = '', invert = false }: { className?: string; invert?: boolean }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-3 group ${className}`} aria-label="AACC — Accueil">
      <div className={`relative ${invert ? 'bg-cream rounded-lg p-1.5' : ''}`}>
        <Image
          src="/logo.png"
          alt="AACC — Association pour l'Action d'une Conduite Citoyenne"
          width={48}
          height={46}
          priority
          className="block"
        />
      </div>
      <div className="hidden sm:flex flex-col leading-none">
        <span
          className="text-[10px] uppercase tracking-[0.2em] font-medium"
          style={{ color: invert ? '#F6F2E9aa' : '#0E111699' }}
        >
          Conduite citoyenne
        </span>
        <span
          className="font-display text-sm tracking-tight mt-1"
          style={{ color: invert ? '#F6F2E9bb' : '#0E111677' }}
        >
          Association loi 1901
        </span>
      </div>
    </Link>
  );
}
