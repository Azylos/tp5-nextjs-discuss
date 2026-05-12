"use client";

import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { PacmanLoader } from "react-spinners";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const router = useRouter();

  async function handleSubmit(e: React.SubmitEvent) {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    const { error } = await authClient.signUp.email({ name, email, password });
    if (error) {
      setErrorMsg(error.message ?? "Inscription impossible.");
      setLoading(false);
    } else {
      router.push("/chat");
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-surface border border-border rounded-2xl shadow-xl p-8">
        <h1 className="text-2xl font-semibold mb-1">Créer un compte</h1>
        <p className="text-muted text-sm mb-6">Rejoins la conversation.</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-sm text-muted">Nom</span>
            <input
              type="text"
              required
              autoComplete="name"
              placeholder="Ton prénom"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2.5 text-text placeholder:text-subtle focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-sm text-muted">Email</span>
            <input
              type="email"
              required
              autoComplete="email"
              placeholder="toi@exemple.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2.5 text-text placeholder:text-subtle focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-sm text-muted">Mot de passe</span>
            <input
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2.5 text-text placeholder:text-subtle focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition"
            />
            <span className="text-xs text-subtle">Au moins 6 caractères</span>
          </label>

          {errorMsg && (
            <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full h-11 bg-accent hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium rounded-lg flex items-center justify-center transition"
          >
            {loading ? <PacmanLoader size={10} color="#ffffff" /> : "S'inscrire"}
          </button>
        </form>

        <p className="text-sm text-muted text-center mt-6">
          Déjà un compte ?{" "}
          <Link href="/login" className="text-accent hover:text-accent-hover font-medium">
            Se connecter
          </Link>
        </p>
      </div>
    </main>
  );
}
