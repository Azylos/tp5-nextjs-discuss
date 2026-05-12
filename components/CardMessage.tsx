"use client";

import Message from "@/types/Message";
import { FaTrash } from "react-icons/fa";

export default function CardMessage({
  m,
  userId,
}: {
  m: Message;
  userId: string | undefined;
}) {
  const isOwn = m.userId === userId;

  async function deleteMessage(_id: string, userId: string | undefined) {
    const request = await fetch("/api/messages", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ _id, userId }),
    });
    if (!request.ok) {
      const data = await request.json();
      console.log(data);
    }
  }

  function handleClick() {
    deleteMessage(m._id, userId);
  }

  return (
    <div className={`group flex flex-col ${isOwn ? "items-end" : "items-start"}`}>
      {!isOwn && (
        <span className="text-xs text-muted mb-1 px-1">{m.userName}</span>
      )}
      <div className={`flex items-end gap-2 max-w-[75%] ${isOwn ? "flex-row-reverse" : "flex-row"}`}>
        <div className={`px-4 py-2 rounded-2xl break-words whitespace-pre-wrap ${isOwn ? "bg-accent text-white rounded-br-md" : "bg-surface-2 text-text rounded-bl-md"}`}>
          {m.content}
        </div>
        {isOwn && (
          <button
            onClick={handleClick}
            aria-label="Supprimer"
            className="opacity-0 group-hover:opacity-100 text-subtle hover:text-red-400 transition p-1.5 rounded"
          >
            <FaTrash className="text-xs" />
          </button>
        )}
      </div>
      <span className={`text-[10px] text-subtle mt-1 px-1`}>{new Date(m.createdAt).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}</span>
    </div>
  );
}
