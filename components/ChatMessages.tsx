"use client";

import { authClient } from "@/lib/auth-client";
import { useEffect, useState } from "react";
import CardMessage from "./CardMessage";
import Message from "@/types/Message";

export default function ChatMessages() {
  const [messages, setMessages] = useState<Message[]>([]);
  const { data: session } = authClient.useSession();

  useEffect(() => {
    async function fetchMessages() {
      const request = await fetch("/api/messages");
      if (!request.ok) {
        console.log(request.status);
        return;
      }
      const data = await request.json();
      setMessages(data);
    }
    fetchMessages();
  }, []);

  if (messages.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center text-muted">
        <p className="text-base">Aucun message pour l'instant.</p>
        <p className="text-sm text-subtle mt-1">Sois le premier à écrire quelque chose.</p>
      </div>
    );
  }

  return (
    <div className="px-4 sm:px-6 py-6 flex gap-3 flex-col">
      {messages.map((m) => (
        <CardMessage m={m} userId={session?.user.id} key={m._id} />
      ))}
    </div>
  );
}
