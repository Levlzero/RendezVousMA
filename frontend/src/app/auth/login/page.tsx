"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button, Input } from "@/components/ui";
import { api } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail]     = useState("");
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api.auth.login(email);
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

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[var(--color-brand)] mb-4">
            <span className="text-white text-xl font-bold">R</span>
          </div>
          <h1 className="text-2xl font-bold text-[var(--color-text)]">Se connecter</h1>
          <p className="text-sm text-[var(--color-text-secondary)] mt-1">
            Entrez votre email pour recevoir un code
          </p>
        </div>

        <div className="bg-[var(--color-surface-raised)] rounded-2xl border border-[var(--color-border)] shadow-[var(--shadow-md)] p-6">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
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
              disabled={!email.trim()}
            >
              Recevoir le code
            </Button>
          </form>
        </div>

        <p className="text-center text-sm text-[var(--color-text-secondary)] mt-6">
          Pas encore de compte ?{" "}
          <Link
            href="/auth/register"
            className="text-[var(--color-brand)] font-medium hover:underline"
          >
            S&apos;inscrire gratuitement
          </Link>
        </p>

      </div>
    </main>
  );
}
