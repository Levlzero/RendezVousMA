"use client";

import { useState, FormEvent, useRef, KeyboardEvent, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui";
import { api } from "@/lib/api";

// Composant interne qui utilise useSearchParams (requis dans un Suspense boundary)
function VerifyForm() {
  const router       = useRouter();
  const searchParams = useSearchParams();
  const email        = searchParams.get("email") ?? "";

  const [digits, setDigits]   = useState(["", "", "", "", "", ""]);
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);
  const [resent, setResent]   = useState(false);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  const code = digits.join("");

  function handleDigit(index: number, value: string) {
    if (!/^\d?$/.test(value)) return;
    const next = [...digits];
    next[index] = value;
    setDigits(next);
    if (value && index < 5) inputs.current[index + 1]?.focus();
  }

  function handleKeyDown(index: number, e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  }

  function handlePaste(e: React.ClipboardEvent) {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    const next = pasted.split("").concat(Array(6).fill("")).slice(0, 6);
    setDigits(next);
    inputs.current[Math.min(pasted.length, 5)]?.focus();
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (code.length < 6) return;
    setError("");
    setLoading(true);

    try {
      const { accessToken, role } = await api.auth.verifyOtp(email, code);
      localStorage.setItem("token", accessToken);
      localStorage.setItem("role", role);
      router.push(role === "PROVIDER" ? "/dashboard" : "/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Code invalide.");
      setDigits(["", "", "", "", "", ""]);
      inputs.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    setResent(false);
    setError("");
    try {
      await api.auth.login(email);
      setResent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors du renvoi.");
    }
  }

  return (
    <main className="min-h-screen bg-[var(--color-surface)] flex items-center justify-center p-4">
      <div className="w-full max-w-sm">

        {/* En-tête */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[var(--color-brand)] mb-4">
            <span className="text-white text-xl font-bold">R</span>
          </div>
          <h1 className="text-2xl font-bold text-[var(--color-text)]">Vérification</h1>
          <p className="text-sm text-[var(--color-text-secondary)] mt-1">
            Code envoyé à <span className="font-medium text-[var(--color-text)]">{email}</span>
          </p>
        </div>

        {/* Formulaire OTP */}
        <div className="bg-[var(--color-surface-raised)] rounded-2xl border border-[var(--color-border)] shadow-[var(--shadow-md)] p-6">
          <form onSubmit={handleSubmit} noValidate>
            {/* Saisie OTP — 6 cases */}
            <fieldset className="border-none p-0 m-0">
              <legend className="sr-only">Code de vérification à 6 chiffres</legend>
              <div className="flex gap-2 justify-center mb-5" onPaste={handlePaste}>
                {digits.map((d, i) => (
                  <input
                    key={i}
                    ref={(el) => { inputs.current[i] = el; }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={d}
                    aria-label={`Chiffre ${i + 1} du code`}
                    onChange={(e) => handleDigit(i, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(i, e)}
                    className={[
                      "w-11 h-14 text-center text-xl font-bold rounded-xl border-2 outline-none transition-all",
                      "bg-[var(--color-surface-input)] text-[var(--color-text)]",
                      error
                        ? "border-[var(--color-error)]"
                        : d
                          ? "border-[var(--color-brand)]"
                          : "border-[var(--color-border)] focus:border-[var(--color-border-focus)]",
                    ].join(" ")}
                  />
                ))}
              </div>
            </fieldset>

            {/* Erreur */}
            {error && (
              <p role="alert" className="text-xs text-[var(--color-error)] text-center mb-4">
                {error}
              </p>
            )}

            {/* Renvoi réussi */}
            {resent && (
              <p className="text-xs text-[var(--color-success)] text-center mb-4">
                Code renvoyé. Vérifiez votre boîte email.
              </p>
            )}

            <Button
              type="submit"
              fullWidth
              loading={loading}
              disabled={code.length < 6}
            >
              Vérifier
            </Button>
          </form>
        </div>

        {/* Renvoi du code */}
        <p className="text-center text-sm text-[var(--color-text-secondary)] mt-6">
          Code non reçu ?{" "}
          <button
            type="button"
            onClick={handleResend}
            className="text-[var(--color-brand)] font-medium hover:underline"
          >
            Renvoyer
          </button>
        </p>

      </div>
    </main>
  );
}

// Suspense requis par Next.js pour les composants utilisant useSearchParams
export default function VerifyPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[var(--color-surface)] flex items-center justify-center">
        <p className="text-[var(--color-text-secondary)]">Chargement…</p>
      </div>
    }>
      <VerifyForm />
    </Suspense>
  );
}
