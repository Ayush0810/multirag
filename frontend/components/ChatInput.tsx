"use client"

import React, { useState } from "react"
import { Send } from "lucide-react"

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isThinking: boolean;
  showSuggestions: boolean;
}

export function ChatInput({ onSendMessage, isThinking, showSuggestions }: ChatInputProps) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || isThinking) return;
    onSendMessage(query);
    setQuery("");
  };

  const suggestions = [
    "What is the main topic of this document?",
    "Summarize the key points in this PDF.",
    "Show me the conclusions and recommendations.",
  ];

  return (
    <div className="p-6 border-t border-zinc-800 bg-zinc-900/60 backdrop-blur-md space-y-4 flex-shrink-0">
      {showSuggestions && (
        <div className="flex flex-wrap gap-2.5 max-w-3xl mx-auto">
          {suggestions.map((s, idx) => (
            <button
              key={idx}
              disabled={isThinking}
              onClick={() => onSendMessage(s)}
              className="text-xs font-semibold px-3 py-1.5 rounded-full border border-zinc-800 hover:border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition-all cursor-pointer disabled:opacity-50"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex gap-3 max-w-3xl mx-auto relative w-full">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          disabled={isThinking}
          placeholder={isThinking ? "DocuChat is searching..." : "Ask something about the document..."}
          className="flex-1 h-12 px-4 rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-100 text-sm focus:outline-none focus:border-indigo-500 transition-colors disabled:opacity-50 placeholder:text-zinc-500 pr-12 w-full"
        />
        <button
          type="submit"
          disabled={!query.trim() || isThinking}
          className="absolute right-1.5 top-1.5 w-9 h-9 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center transition-all disabled:opacity-40 disabled:hover:bg-indigo-600 cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
