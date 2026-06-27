"use client"

import React from "react"
import { FileText, Trash2, Database, UploadCloud, Info, RefreshCw } from "lucide-react"
import { DocumentInfo } from "../hooks/usePdfChat"

interface SidebarProps {
  documents: DocumentInfo[];
  totalChunks: number | null;
  isUploading: boolean;
  onFileUpload: (file: File) => void;
  onReset: () => void;
  onDeleteDocument: (id: number) => void;
}

export function Sidebar({
  documents,
  totalChunks,
  isUploading,
  onFileUpload,
  onReset,
  onDeleteDocument
}: SidebarProps) {
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileUpload(e.target.files[0]);
    }
  };

  return (
    <aside className="w-80 bg-zinc-900 border-r border-zinc-800 flex flex-col text-zinc-300 flex-shrink-0">
      {/* Title Header */}
      <div className="p-6 border-b border-zinc-800 flex items-center gap-2.5">
        <div className="bg-indigo-600 p-2 rounded-xl text-white">
          <FileText className="w-5 h-5" />
        </div>
        <div>
          <h1 className="font-extrabold text-zinc-100 text-lg tracking-tight">DocuChat AI</h1>
          <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">Semantic Document QA</p>
        </div>
      </div>

      {/* Main Panel Content */}
      <div className="flex-1 p-6 space-y-6 overflow-y-auto">
        
        {/* Document Stats / State */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-zinc-500">Knowledge Base</h3>
            {documents.length > 0 && (
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="text-xs text-indigo-400 hover:text-indigo-300 font-bold flex items-center gap-1 transition-colors disabled:opacity-50"
              >
                + Add PDF
              </button>
            )}
          </div>
          
          {documents.length > 0 ? (
            <div className="space-y-3">
              <div className="max-h-72 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                {documents.map((doc) => (
                  <div key={doc.id} className="p-3 rounded-xl bg-zinc-800/40 border border-zinc-800/80 flex items-center justify-between gap-2 hover:bg-zinc-800/60 transition-all">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <div className="p-1.5 rounded bg-indigo-500/10 text-indigo-400 mt-0.5 flex-shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-xs text-zinc-200 truncate" title={doc.filename}>{doc.filename}</p>
                        <p className="text-[10px] text-zinc-500">Uploaded {doc.upload_date}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => onDeleteDocument(doc.id)}
                      className="p-1.5 text-zinc-500 hover:text-rose-400 hover:bg-rose-500/10 rounded transition-colors"
                      title="Delete document"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {totalChunks !== null && (
                <div className="flex items-center justify-between text-xs py-2 border-t border-zinc-850 text-zinc-400">
                  <span className="flex items-center gap-1.5"><Database className="w-3.5 h-3.5 text-zinc-500" /> Chunks Added</span>
                  <span className="font-mono bg-zinc-950 px-2 py-0.5 rounded text-indigo-400 font-bold">{totalChunks}</span>
                </div>
              )}

              <div className="flex items-center justify-between gap-2 pt-1.5">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[11px] text-emerald-400 font-semibold">Ready to Query</span>
                </div>
                <button
                  onClick={onReset}
                  className="text-xs flex items-center gap-1 text-zinc-400 hover:text-indigo-400 font-semibold transition-colors"
                  title="Clear chat window"
                >
                  <RefreshCw className="w-3 h-3" /> Clear Chat
                </button>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-xl border border-dashed border-zinc-800 text-center py-6 space-y-3">
              <p className="text-xs text-zinc-500">No documents in database.</p>
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="inline-flex items-center gap-2 text-xs font-semibold px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors disabled:opacity-50"
              >
                {isUploading ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-zinc-300 border-t-zinc-800 rounded-full animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <UploadCloud className="w-3.5 h-3.5" /> Select PDF
                  </>
                )}
              </button>
            </div>
          )}
          
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="application/pdf"
            className="hidden"
          />
        </div>

        {/* Instructions Panel */}
        <div className="space-y-3 pt-2 border-t border-zinc-850">
          <h3 className="text-xs uppercase font-extrabold tracking-wider text-zinc-500 flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5" /> How it works
          </h3>
          <div className="space-y-3 text-xs text-zinc-400 pl-1 leading-relaxed">
            <div className="flex gap-2">
              <span className="font-bold text-indigo-400">1.</span>
              <p>Upload one or more PDFs. The backend parses and indexes them incrementally using SQLite & FAISS.</p>
            </div>
            <div className="flex gap-2">
              <span className="font-bold text-indigo-400">2.</span>
              <p>Ask questions in the chat. The retriever searches across all documents for relevant information.</p>
            </div>
            <div className="flex gap-2">
              <span className="font-bold text-indigo-400">3.</span>
              <p>The AI answers using only the uploaded sources, citing the specific PDF filename and page number.</p>
            </div>
          </div>
        </div>

      </div>

      {/* Footer Info */}
      <div className="p-6 border-t border-zinc-800 text-center text-xs text-zinc-600">
        <p>Powered by FastAPI, FAISS, and LangChain</p>
      </div>
    </aside>
  );
}

