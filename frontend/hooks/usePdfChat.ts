"use client"

import { useState, useEffect, useCallback } from "react"

export interface DocumentInfo {
  id: number;
  filename: string;
  upload_date: string;
}

export interface Source {
  filename: string;
  page: number;
  content: string;
}

export interface Message {
  role: "user" | "assistant";
  content: string;
  sources?: Source[];
}

export function usePdfChat() {
  const [documents, setDocuments] = useState<DocumentInfo[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [totalChunks, setTotalChunks] = useState<number | null>(null);

  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

  const fetchDocuments = useCallback(async () => {
    try {
      const response = await fetch(`${baseUrl}/documents/`);
      if (!response.ok) {
        throw new Error(`Failed to fetch documents list: status ${response.status}`);
      }
      const data = await response.json();
      setDocuments(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to load documents.");
    }
  }, [baseUrl]);

  // Fetch documents on mount
  useEffect(() => {
    fetchDocuments();
  }, [fetchDocuments]);

  const handleFileUpload = async (selectedFile: File) => {
    if (selectedFile.type !== "application/pdf") {
      setError("Please select a valid PDF document.");
      return;
    }

    setIsUploading(true);
    setError(null);

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const response = await fetch(`${baseUrl}/upload/`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Failed to upload file. Server responded with status ${response.status}`);
      }

      const data = await response.json();
      setTotalChunks(data.total_chunks || null);
      await fetchDocuments();
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred during document upload.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleSendMessage = async (question: string) => {
    if (!question.trim()) return;

    const userMessage: Message = { role: "user", content: question };
    setMessages((prev) => [...prev, userMessage]);
    setIsThinking(true);
    setError(null);

    try {
      const response = await fetch(`${baseUrl}/chat/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question }),
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch answer. Server responded with status ${response.status}`);
      }

      const data = await response.json();
      
      const assistantMessage: Message = {
        role: "assistant",
        content: data.answer,
        sources: data.sources || [],
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred while communicating with the AI model.");
      
      const errorMessage: Message = {
        role: "assistant",
        content: "Error: I couldn't get a response. Please check your backend connection.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsThinking(false);
    }
  };

  const deleteDocument = async (id: number) => {
    setError(null);
    try {
      const response = await fetch(`${baseUrl}/documents/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error(`Failed to delete document: status ${response.status}`);
      }
      await fetchDocuments();
    } catch (err: any) {
      setError(err.message || "Failed to delete document.");
    }
  };

  const handleReset = () => {
    setMessages([]);
    setError(null);
    setTotalChunks(null);
    setIsUploading(false);
    setIsThinking(false);
  };

  return {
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
    fetchDocuments,
  };
}

