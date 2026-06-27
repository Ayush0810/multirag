"use client"

import React, { useEffect, useRef, useState } from "react"
import { Message } from "../hooks/usePdfChat"
import { User, Bot, BookOpen, ChevronDown, ChevronUp } from "lucide-react"

interface ChatWindowProps {
  messages: Message[];
  isThinking: boolean;
}

export function ChatWindow({ messages, isThinking }: ChatWindowProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking]);

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-zinc-950/40">
      {messages.map((message, index) => (
        <MessageBubble key={index} message={message} />
      ))}

      {isThinking && (
        <div className="flex gap-4 max-w-3xl animate-pulse">
          <div className="w-8 h-8 rounded-lg bg-zinc-850 border border-zinc-800 flex items-center justify-center text-indigo-400 flex-shrink-0">
            <Bot className="w-4 h-4" />
          </div>
          <div className="space-y-2 flex-1">
            <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl rounded-tl-sm text-sm text-zinc-400 inline-flex items-center gap-3">
              <span className="flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce" style={{ animationDelay: "300ms" }} />
              </span>
              <span>DocuChat is searching source chunks...</span>
            </div>
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}

function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";
  const [showSources, setShowSources] = useState(false);

  return (
    <div className={`flex gap-4 max-w-3xl ${isUser ? "ml-auto flex-row-reverse" : ""}`}>
      {/* Avatar */}
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 border 
        ${isUser 
          ? "bg-indigo-600 border-indigo-500 text-white" 
          : "bg-zinc-850 border-zinc-800 text-indigo-400"
        }`}
      >
        {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
      </div>

      {/* Bubble Content */}
      <div className="space-y-3 flex-1 min-w-0">
        <div className={`p-4 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap
          ${isUser 
            ? "bg-indigo-600/10 border border-indigo-500/20 text-indigo-50 rounded-tr-sm ml-auto text-left inline-block w-auto max-w-full" 
            : "bg-zinc-900 border border-zinc-850 text-zinc-200 rounded-tl-sm w-full block"
          }`}
        >
          {message.content}
        </div>

        {/* Collapsible Sources (only for assistant messages that have them) */}
        {!isUser && message.sources && message.sources.length > 0 && (
          <div className="pl-0.5">
            <button
              onClick={() => setShowSources(!showSources)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{showSources ? "Hide References" : `View References (${message.sources.length})`}</span>
              {showSources ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>

            {showSources && (
              <div className="mt-2.5 space-y-2 border-l border-zinc-800 pl-4 animate-fade-in">
                {message.sources.map((src, i) => (
                  <div key={i} className="p-3 rounded-lg bg-zinc-900/50 border border-zinc-850 text-xs text-zinc-400 space-y-1">
                    <span className="font-bold text-indigo-400 uppercase tracking-wider text-[10px]">
                      {src.filename} — Page {src.page}
                    </span>
                    <p className="leading-normal">{src.content}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
