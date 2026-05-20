"use client";
import { useChat } from "@ai-sdk/react";
import { useState } from "react";

export default function Chat() {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status } = useChat();
  const isLoading = status === "streaming" || status === "submitted";

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage({ text: input });
    setInput("");
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-900 via-black to-gray-900 text-gray-100 font-sans flex flex-col items-center py-12 px-4">
      <div className="w-full max-w-2xl mb-8 text-center">
        <h1 className="text-3xl font-light tracking-wide text-transparent bg-clip-text bg-linear-to-br from-blue-400 to-emerald-400">
          Respan Integration Demo
        </h1>
        <p className="text-gray-400 text-sm mt-2">
          Designed & Engineered by Zoe Meng
        </p>
      </div>

      <div className="w-full max-w-2xl bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[600px]">
        <div className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">
          {messages.length === 0 && (
            <div className="flex items-center justify-center h-full text-gray-500 font-light">
              Send a message to test the Respan API latency...
            </div>
          )}
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-5 py-3 text-sm leading-relaxed ${
                  m.role === "user"
                    ? "bg-blue-600/80 text-white rounded-br-none"
                    : "bg-white/10 text-gray-200 rounded-bl-none border border-white/5"
                }`}
              >
                {m.parts
                  .filter((part) => part.type === "text")
                  .map((part, i) => (
                    <span key={i}>{part.text}</span>
                  ))}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="text-gray-400 text-xs animate-pulse pl-2">
              AI is thinking...
            </div>
          )}
        </div>

        <div className="p-4 border-t border-white/10 bg-black/20">
          <form onSubmit={onSubmit} className="flex gap-3">
            <input
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder-gray-500 text-white"
              value={input}
              placeholder="Ask something to test the API..."
              onChange={(e) => setInput(e.target.value)}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="bg-white text-black px-6 py-3 rounded-xl text-sm font-medium hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
