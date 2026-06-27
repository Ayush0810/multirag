"use client"

import React from "react"
import { usePdfChat } from "../hooks/usePdfChat"
import { Sidebar } from "../components/Sidebar"
import { EmptyState } from "../components/EmptyState"
import { ChatWindow } from "../components/ChatWindow"
import { ChatInput } from "../components/ChatInput"

export default function Home() {
  const {
    documents,
    isUploading,
    isThinking,
    messages,
    error,
    totalChunks,
    handleFileUpload,
    handleSendMessage,
    handleReset,
    deleteDocument,
  } = usePdfChat();

  return (
    <div className="flex h-screen w-screen bg-zinc-950 text-zinc-100 overflow-hidden">
      {/* Sidebar control panel */}
      <Sidebar
        documents={documents}
        totalChunks={totalChunks}
        isUploading={isUploading}
        onFileUpload={handleFileUpload}
        onReset={handleReset}
        onDeleteDocument={deleteDocument}
      />

      {/* Main Q&A workspace */}
      <main className="flex-1 flex flex-col min-w-0 bg-zinc-950/20 overflow-hidden">
        {documents.length === 0 ? (
          <div className="flex-1 flex items-center justify-center overflow-y-auto">
            <EmptyState
              onFileUpload={handleFileUpload}
              isUploading={isUploading}
              error={error}
            />
          </div>
        ) : (
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
            {/* Scrollable chat log */}
            <ChatWindow messages={messages} isThinking={isThinking} />

            {/* Sticky prompt text bar */}
            <ChatInput
              onSendMessage={handleSendMessage}
              isThinking={isThinking}
              showSuggestions={messages.length === 0}
            />
          </div>
        )}
      </main>
    </div>
  );
}

