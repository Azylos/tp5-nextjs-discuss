import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <h1 className="text-7xl sm:text-8xl font-bold text-accent tracking-tight">404</h1>
      <h2 className="mt-4 text-xl font-semibold">Page non trouvée</h2>
      <p className="mt-2 text-muted max-w-sm">Cette page n&apos;existe pas ou a été déplacée.</p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white font-medium px-5 py-2.5 rounded-lg transition"
      >
        Retour à l&apos;accueil
      </Link>
    </main>
  );
}
