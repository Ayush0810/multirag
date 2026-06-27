"use client"

import React, { useState } from "react"
import { UploadCloud, FileText, Sparkles, AlertCircle } from "lucide-react"

interface EmptyStateProps {
  onFileUpload: (file: File) => void;
  isUploading: boolean;
  error: string | null;
}

export function EmptyState({ onFileUpload, isUploading, error }: EmptyStateProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileUpload(e.target.files[0]);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 max-w-2xl mx-auto space-y-8 text-center py-20 animate-fade-in">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/30 text-indigo-700 dark:text-indigo-400 text-xs font-semibold uppercase tracking-wider border border-indigo-100 dark:border-indigo-900/40">
          <Sparkles className="w-3.5 h-3.5" /> Next-Gen Document QA
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
          Chat with your <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-teal-500 bg-clip-text text-transparent">PDF Documents</span>
        </h2>
        <p className="text-muted-foreground text-sm max-w-md mx-auto">
          Upload any research paper, study guide, or report. Extract facts, clarify text details, and search items instantly.
        </p>
      </div>

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !isUploading && fileInputRef.current?.click()}
        className={`w-full border-2 border-dashed rounded-2xl p-12 cursor-pointer transition-all duration-300 flex flex-col items-center justify-center space-y-4
          ${isDragOver
            ? "border-indigo-500 bg-indigo-50/20 dark:bg-indigo-950/10 scale-[0.99]"
            : "border-zinc-200 dark:border-zinc-800 hover:border-indigo-400 hover:bg-slate-50/50 dark:hover:bg-zinc-900/30"
          } ${isUploading ? "opacity-60 cursor-not-allowed" : ""}`}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="application/pdf"
          className="hidden"
          disabled={isUploading}
        />
        
        <div className={`p-4 rounded-full transition-all duration-300
          ${isUploading 
            ? "bg-indigo-100 dark:bg-indigo-950/40 text-indigo-500 animate-spin" 
            : "bg-indigo-50 dark:bg-indigo-950/30 text-indigo-500"
          }`}
        >
          <UploadCloud className="w-8 h-8" />
        </div>

        <div className="space-y-1">
          <p className="font-semibold text-zinc-700 dark:text-zinc-300">
            {isUploading ? "Uploading & Indexing PDF..." : "Drag & drop PDF here"}
          </p>
          <p className="text-xs text-muted-foreground">
            {isUploading ? "Please wait while we process content chunks" : "or click to upload from computer"}
          </p>
        </div>
      </div>

      {error && (
        <div className="flex items-start gap-3 p-4 w-full rounded-xl bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 text-rose-800 dark:text-rose-300 text-sm text-left animate-shake">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold">Upload Failed:</span> {error}
          </div>
        </div>
      )}
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full text-left text-xs pt-4">
        <div className="p-4 rounded-xl border border-zinc-100 dark:border-zinc-900 bg-white/50 dark:bg-zinc-900/20">
          <h4 className="font-bold text-zinc-800 dark:text-zinc-200 mb-1">1. Smart Chunking</h4>
          <p className="text-muted-foreground">PDF text is automatically parsed and split into overlapping context units.</p>
        </div>
        <div className="p-4 rounded-xl border border-zinc-100 dark:border-zinc-900 bg-white/50 dark:bg-zinc-900/20">
          <h4 className="font-bold text-zinc-800 dark:text-zinc-200 mb-1">2. Local Embeddings</h4>
          <p className="text-muted-foreground">Sentences are mapped into dense vectors locally via sentence-transformers.</p>
        </div>
        <div className="p-4 rounded-xl border border-zinc-100 dark:border-zinc-900 bg-white/50 dark:bg-zinc-900/20">
          <h4 className="font-bold text-zinc-800 dark:text-zinc-200 mb-1">3. Deep Retrieval</h4>
          <p className="text-muted-foreground">Retrieves context layers with exact source annotations and page numbers.</p>
        </div>
      </div>
    </div>
  );
}
