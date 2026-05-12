"use client";

import { authClient } from "@/lib/auth-client";
import { useEffect, useState } from "react";
import CardMessage from "./CardMessage";
import Message from "@/types/Message";

export default function ChatMessages() {
  const [messages, setMessages] = useState<Message[]>([]);
  const { data: session } = authClient.useSession();

  useEffect(() => {
    const es = new EventSource("/api/messages/stream");
    es.onmessage = (e) => setMessages(JSON.parse(e.data));
    return () => es.close();
  }, []);

  if (messages.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center text-muted">
        <p className="text-base">Aucun message pour l&apos;instant.</p>
        <p className="text-sm text-subtle mt-1">
          Sois le premier à écrire quelque chose.
        </p>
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
