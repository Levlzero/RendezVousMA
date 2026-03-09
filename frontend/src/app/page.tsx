import Link from "next/link";
import { Button, Badge } from "@/components/ui";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[var(--color-surface)] flex flex-col items-center justify-center p-6 text-center">

      {/* Logo */}
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[var(--color-brand)] mb-6 shadow-[var(--shadow-md)]">
        <span className="text-white text-3xl font-bold">R</span>
      </div>

      {/* Titre */}
      <h1 className="text-3xl font-bold text-[var(--color-text)] tracking-tight">
        RendezVous.ma
      </h1>
      <p className="text-[var(--color-text-secondary)] mt-2 max-w-sm">
        Trouvez et réservez vos prestataires de services au Maroc — coiffure, esthétique, massage, shooting photo et plus.
      </p>

      <Badge variant="success" dot className="mt-4">
        Application en cours de développement
      </Badge>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 mt-8">
        <Link href="/auth/register">
          <Button size="lg">Créer un compte client</Button>
        </Link>
        <Link href="/auth/login">
          <Button size="lg" variant="secondary">Se connecter</Button>
        </Link>
      </div>

      {/* Liens dev */}
      <div className="mt-12 flex flex-col gap-1 text-xs text-[var(--color-text-muted)]">
        <span className="font-medium text-[var(--color-text-tertiary)] mb-1">Pages disponibles</span>
        <Link href="/auth/register" className="hover:text-[var(--color-brand)]">/auth/register — Inscription client</Link>
        <Link href="/auth/login"    className="hover:text-[var(--color-brand)]">/auth/login — Connexion</Link>
        <Link href="/auth/verify"   className="hover:text-[var(--color-brand)]">/auth/verify — Vérification OTP</Link>
        <Link href="/design"        className="hover:text-[var(--color-brand)]">/design — Design system (dev)</Link>
      </div>

    </main>
  );
}
