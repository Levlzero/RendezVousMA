"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button, Input } from "@/components/ui";
import { api } from "@/lib/api";

export default function RegisterPage() {
  const router = useRouter();

  const [firstName, setFirstName] = useState("");
  const [email, setEmail]         = useState("");
  const [error, setError]         = useState("");
  const [loading, setLoading]     = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api.auth.register(email, firstName);
      // Passer l'email à la page OTP via query param
      router.push(`/auth/verify?email=${encodeURIComponent(email)}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[var(--color-surface)] flex items-center justify-center p-4">
      <div className="w-full max-w-sm">

        {/* Logo / marque */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[var(--color-brand)] mb-4">
            <span className="text-white text-xl font-bold">R</span>
          </div>
          <h1 className="text-2xl font-bold text-[var(--color-text)]">Créer un compte</h1>
          <p className="text-sm text-[var(--color-text-secondary)] mt-1">
            Rejoignez RendezVous.ma gratuitement
          </p>
        </div>

        {/* Formulaire */}
        <div className="bg-[var(--color-surface-raised)] rounded-2xl border border-[var(--color-border)] shadow-[var(--shadow-md)] p-6">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <Input
              label="Prénom"
              type="text"
              placeholder="Fatima"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
              autoComplete="given-name"
            />
            <Input
              label="Email"
              type="email"
              placeholder="vous@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              error={error || undefined}
            />

            <Button
              type="submit"
              fullWidth
              loading={loading}
              disabled={!firstName.trim() || !email.trim()}
            >
              Continuer
            </Button>
          </form>
        </div>

        {/* Lien connexion */}
        <p className="text-center text-sm text-[var(--color-text-secondary)] mt-6">
          Déjà un compte ?{" "}
          <Link
            href="/auth/login"
            className="text-[var(--color-brand)] font-medium hover:underline"
          >
            Se connecter
          </Link>
        </p>

      </div>
    </main>
  );
}
