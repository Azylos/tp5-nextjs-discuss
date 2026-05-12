import ChatInput from "@/components/ChatInput";
import ChatMessages from "@/components/ChatMessages";
import LogoutButton from "@/components/LogoutButton";

export default function ChatPage() {
  return (
    <div className="flex flex-col h-screen">
      <header className="flex items-center justify-between px-4 sm:px-6 h-14 border-b border-border bg-surface/60 backdrop-blur sticky top-0 z-10">
        <h1 className="text-base font-semibold tracking-tight">Discuss</h1>
        <LogoutButton />
      </header>
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto w-full">
          <ChatMessages />
        </div>
      </div>
      <div className="border-t border-border bg-surface/60 backdrop-blur">
        <div className="max-w-3xl mx-auto w-full px-4 sm:px-6 py-3">
          <ChatInput />
        </div>
      </div>
    </div>
  );
}
