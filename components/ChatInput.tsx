"use client";

import { useState } from "react";
import { FaPaperPlane } from "react-icons/fa";

export default function ChatInput() {
  const [content, setContent] = useState("");

  async function handleSubmit(e: React.SubmitEvent) {
    e.preventDefault();
    if (!content.trim()) return;

    const request = await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    });

    if (request.ok) {
      setContent("");
    }
  }

  return (
    <form className="flex items-center gap-2" onSubmit={handleSubmit}>
      <input
        type="text"
        name="message"
        autoComplete="off"
        placeholder="Votre Message..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="flex-1 bg-surface-2 border border-border rounded-full px-5 py-2.5 text-text placeholder:text-subtle focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition"
      />
      <button
        type="submit"
        disabled={!content.trim()}
        aria-label="Envoyer"
        className="shrink-0 h-11 w-11 bg-accent hover:bg-accent-hover disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-full flex items-center justify-center transition"
      >
        <FaPaperPlane />
      </button>
    </form>
  );
}
