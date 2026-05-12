"use client";

import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { FaSignOutAlt } from "react-icons/fa";

export default function LogoutButton() {
  const router = useRouter();

  async function handleSignOut() {
    await authClient.signOut();
    router.push("/login");
  }

  return (
    <button
      onClick={handleSignOut}
      aria-label="Se déconnecter"
      className="inline-flex items-center gap-2 text-sm text-muted hover:text-text hover:bg-surface-2 px-3 py-1.5 rounded-lg transition"
    >
      <FaSignOutAlt className="text-base" />
      <span className="hidden sm:inline">Se déconnecter</span>
    </button>
  );
}