"use client";

import { useState, useRef, useEffect, useCallback } from 'react';
import Sidebar from '@/components/chat/Sidebar';
import Header from '@/components/chat/Header';
import Message from '@/components/chat/Message';
import TypingIndicator from '@/components/chat/TypingIndicator';
import QuickPrompts from '@/components/chat/QuickPrompts';
import ChatInput from '@/components/chat/ChatInput';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date | number;
}

const WELCOME_MESSAGE = (module: string): ChatMessage => ({
  role: 'assistant',
  content: `Hey! I'm ARIA, IBF's AI assistant ⚡\n\nI'm here to help you with the **${module}** module and everything IBF. Whether you're a founder, freelancer, or teen — IBF is 100% free and built for you.\n\nWhat would you like to know?`,
  timestamp: Date.now(),
});

export default function ChatPage() {
  const [activeModule, setActiveModule] = useState('Incubator');
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE('Incubator')]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [newMsgIndex, setNewMsgIndex] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  function handleModuleClick(moduleName: string) {
    setActiveModule(moduleName);
    setMessages([WELCOME_MESSAGE(moduleName)]);
    setInput('');
    setError(null);
  }

  function handleClear() {
    setMessages([WELCOME_MESSAGE(activeModule)]);
    setInput('');
    setError(null);
  }

  const handleSend = useCallback(async (text?: string) => {
    const msg = text || input.trim();
    if (!msg || loading) return;

    const userMsg: ChatMessage = { role: 'user', content: msg, timestamp: Date.now() };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setInput('');
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updated.map(m => ({ role: m.role, content: m.content })),
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "API error");

      const assistantMsg: ChatMessage = { role: 'assistant', content: data.content, timestamp: Date.now() };
      setMessages(prev => {
        setNewMsgIndex(prev.length);
        return [...prev, assistantMsg];
      });
    } catch (err: any) {
      setError(err.message || 'Connection error. Please try again.');
      // Remove the user message on error
      setMessages(prev => prev.slice(0, -1));
    } finally {
      setLoading(false);
    }
  }, [input, loading, messages]);

  return (
    <div style={{
      height: '100vh', width: '100vw',
      display: 'flex', overflow: 'hidden',
      background: '#020b18',
      backgroundImage: `
        radial-gradient(ellipse at 15% 15%, rgba(0,212,255,0.06) 0%, transparent 55%),
        radial-gradient(ellipse at 85% 85%, rgba(168,85,247,0.06) 0%, transparent 55%),
        radial-gradient(ellipse at 50% 50%, rgba(34,197,94,0.02) 0%, transparent 70%)
      `,
    }}>
      {/* Sidebar */}
      <Sidebar
        activeModule={activeModule}
        onModuleClick={handleModuleClick}
        chatCount={messages.length}
      />

      {/* Main Chat Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
        {/* Header */}
        <Header activeModule={activeModule} onClear={handleClear} />

        {/* Messages */}
        <div style={{
          flex: 1, overflowY: 'auto',
          padding: '24px 24px 8px',
        }}>
          {messages.map((msg, i) => (
            <Message key={i} msg={msg} isNew={i === newMsgIndex} />
          ))}
          {loading && <TypingIndicator />}

          {/* Error message */}
          {error && (
            <div style={{
              background: 'rgba(255,80,80,0.1)', border: '1px solid rgba(255,80,80,0.2)',
              borderRadius: 10, padding: '10px 14px', marginBottom: 16,
              color: '#ff6b6b', fontSize: 13,
              animation: 'slideInUp 0.3s ease',
            }}>
              ⚠️ {error}
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Quick Prompts */}
        <QuickPrompts onSelect={handleSend} disabled={loading} />

        {/* Input */}
        <ChatInput
          value={input}
          onChange={setInput}
          onSend={() => handleSend()}
          loading={loading}
        />
      </div>
    </div>
  );
}
