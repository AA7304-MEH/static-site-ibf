"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useFounderStore } from "@/store/founderStore";
import { useStudentStore } from "@/store/studentStore";
import { Send, Bot, ArrowLeft, Sparkles } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const WELCOME_MESSAGES: Record<string, string> = {
  founder: "Hey there, Founder! 👋 I'm your IBF AI Advisor. I've loaded your startup profile and I'm ready to help you find the perfect interns, craft your pitch for talent, or think through your hiring strategy. What's on your mind today?",
  student: "Hey there! 🚀 I'm your IBF Career Coach. I've reviewed your profile and I'm pumped to help you find the perfect startup internship, prep your applications, or map out your career path. What would you like to explore?",
};

const SUGGESTED_PROMPTS: Record<string, string[]> = {
  founder: [
    "What type of intern should I hire first?",
    "Help me write an internship description",
    "How do I evaluate intern candidates?",
    "What equity should I offer an intern?",
  ],
  student: [
    "Which startups suit my profile best?",
    "Help me write a cold email to a founder",
    "How should I prepare for a startup interview?",
    "What skills should I develop next?",
  ],
};

// ==== Typing Indicator ====
function TypingIndicator() {
  return (
    <div className="flex gap-1.5 items-center px-4 py-3">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="w-2 h-2 bg-teal-DEFAULT rounded-full"
          animate={{ y: ["0%", "-50%", "0%"] }}
          transition={{ duration: 0.6, delay: i * 0.15, repeat: Infinity }}
        />
      ))}
    </div>
  );
}

// ==== Chat Bubble ====
function ChatBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"} items-end`}
    >
      {/* Avatar */}
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-DEFAULT to-teal-dim flex-shrink-0 flex items-center justify-center mb-0.5">
          <Bot className="w-4 h-4 text-navy" />
        </div>
      )}

      <div className={`flex flex-col gap-1 max-w-[78%] ${isUser ? "items-end" : "items-start"}`}>
        {isUser ? (
          <div className="chat-bubble-user">{message.content}</div>
        ) : (
          <div className="chat-bubble-ai whitespace-pre-wrap">{message.content}</div>
        )}
        <span className="text-xs text-muted/60 px-1">
          {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </span>
      </div>
    </motion.div>
  );
}

// ==== Main Chat Page ====
export default function ChatPage() {
  const params = useParams();
  const role = (params?.role as string) === "founder" ? "founder" : "student";

  const { founderProfile } = useFounderStore();
  const { studentProfile } = useStudentStore();
  const profile = role === "founder" ? founderProfile : studentProfile;
  const displayName = role === "founder"
    ? (founderProfile.fullName || "Founder")
    : (studentProfile.fullName || "Student");

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: WELCOME_MESSAGES[role],
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim() || isLoading) return;
    setShowSuggestions(false);

    const userMsg: Message = {
      id: `user_${Date.now()}`,
      role: "user",
      content: content.trim(),
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
          profile,
          role,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "API error");

      const aiMsg: Message = {
        id: `ai_${Date.now()}`,
        role: "assistant",
        content: data.content,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      const errorMsg: Message = {
        id: `err_${Date.now()}`,
        role: "assistant",
        content: "⚠️ I couldn't connect right now. Please make sure your OPENROUTER_API_KEY is configured in `.env.local`, then try again.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMsg]);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, messages, profile, role]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const accentColor = role === "founder" ? "teal" : "amber";

  return (
    <div className="min-h-screen bg-navy flex flex-col">
      {/* ===== HEADER ===== */}
      <header className="glass border-b border-white/5 px-6 py-4 flex items-center gap-4 flex-shrink-0 z-10">
        <Link href={`/onboarding/${role}`} className="text-muted hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-DEFAULT to-teal-dim flex items-center justify-center">
          <Bot className="w-5 h-5 text-navy" />
        </div>
        <div className="flex-1">
          <p className="font-syne font-bold text-white text-sm">IBF AI {role === "founder" ? "Advisor" : "Career Coach"}</p>
          <p className="text-muted text-xs flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-teal-DEFAULT rounded-full animate-pulse" /> Online
          </p>
        </div>
        <div className="glass-teal rounded-xl px-3 py-1.5 text-xs text-teal-DEFAULT font-semibold font-syne flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          {role === "founder" ? founderProfile.companyName || "Your Startup" : displayName}
        </div>
      </header>

      {/* ===== MESSAGES ===== */}
      <div className="flex-1 overflow-y-auto px-4 md:px-8 py-6 space-y-5 max-w-4xl mx-auto w-full">
        <AnimatePresence>
          {messages.map((msg) => (
            <ChatBubble key={msg.id} message={msg} />
          ))}
        </AnimatePresence>

        {/* Typing indicator */}
        {isLoading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-end gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-DEFAULT to-teal-dim flex-shrink-0 flex items-center justify-center">
              <Bot className="w-4 h-4 text-navy" />
            </div>
            <div className="chat-bubble-ai">
              <TypingIndicator />
            </div>
          </motion.div>
        )}

        {/* Suggested prompts */}
        {showSuggestions && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-4"
          >
            <p className="text-muted text-xs mb-3 ml-11">Suggested questions:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 ml-11">
              {SUGGESTED_PROMPTS[role].map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => sendMessage(prompt)}
                  className={`text-left glass px-4 py-3 rounded-xl border text-sm transition-all card-hover ${
                    accentColor === "teal"
                      ? "border-teal-DEFAULT/10 hover:border-teal-DEFAULT/30 text-muted hover:text-white"
                      : "border-amber-DEFAULT/10 hover:border-amber-DEFAULT/30 text-muted hover:text-white"
                  }`}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* ===== INPUT ===== */}
      <div className="glass border-t border-white/5 px-4 md:px-8 py-4 flex-shrink-0">
        <div className="max-w-4xl mx-auto flex items-end gap-3">
          <div className="flex-1 glass rounded-2xl border border-navy-border focus-within:border-teal-DEFAULT/50 transition-colors overflow-hidden">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={`Ask your ${role === "founder" ? "AI Advisor" : "Career Coach"} anything... (Enter to send, Shift+Enter for new line)`}
              rows={1}
              style={{ resize: "none", maxHeight: "120px", overflowY: "auto" }}
              className="w-full bg-transparent p-4 text-sm text-white placeholder-muted outline-none font-dm"
            />
          </div>
          <button
            onClick={() => sendMessage(input)}
            disabled={isLoading || !input.trim()}
            className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
              accentColor === "teal"
                ? "bg-gradient-to-br from-teal-DEFAULT to-teal-dim hover:shadow-teal"
                : "bg-gradient-to-br from-amber-DEFAULT to-amber-dim hover:shadow-amber"
            } disabled:opacity-40 disabled:cursor-not-allowed`}
          >
            <Send className="w-5 h-5 text-navy" />
          </button>
        </div>
        <p className="text-center text-muted/40 text-xs mt-2">Powered by Advanced AI · Your profile context is loaded</p>
      </div>

      {/* Background glows */}
      <div className="fixed top-1/3 left-20 w-80 h-80 bg-teal-DEFAULT/3 rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="fixed bottom-1/4 right-20 w-64 h-64 bg-amber-DEFAULT/3 rounded-full blur-3xl pointer-events-none -z-0" />
    </div>
  );
}
