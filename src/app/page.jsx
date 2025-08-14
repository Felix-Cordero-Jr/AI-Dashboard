// src/app/page.jsx
'use client';

import { useEffect, useMemo, useState } from 'react';
import LayoutShell from '@/components/LayoutShell';
import ChatWindow from '@/components/ChatWindow';
import MessageInput from '@/components/MessageInput';
import CommandsPanel from '@/components/CommandsPanel';
import SessionStats from '@/components/SessionStats';

import { getOrCreateSessionId, clearSessionId } from '@/lib/storage';
import { addMessage, fetchMessages, resetChat, createSessionIfNeeded, getSessionStats } from '@/lib/chatService';

export default function MainChatPage() {
  const [sessionId, setSessionId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [sending, setSending] = useState(false);
  const [thinking, setThinking] = useState(false);
  const [stats, setStats] = useState({ sessionsToday: 0, topics: [], avgResponseTimeMs: null });

  // Initialize session
  useEffect(() => {
    const id = getOrCreateSessionId();
    setSessionId(id);
    createSessionIfNeeded(id).catch(console.error);
  }, []);

  // Load messages & stats
  useEffect(() => {
    if (!sessionId) return;
    const load = async () => {
      const [msgs, s] = await Promise.all([fetchMessages(sessionId), getSessionStats()]);
      setMessages(msgs);
      setStats(s);
    };
    load().catch(console.error);
  }, [sessionId]);

  const handleSend = async (text) => {
    if (!sessionId) return;
    setSending(true);

    // Persist user's message
    const userMsg = await addMessage(sessionId, 'user', text);
    setMessages((m) => [...m, userMsg]);

    // Simulate assistant reply (in a real app, call your backend/LLM)
    setThinking(true);
    try {
      // You can replace this with a call to your API route.
      const replyText =
        "Thanks for reaching out! I'm a demo assistant. Ask anything about your account, billing, or getting started.";
      // tiny delay to show spinner
      await new Promise((r) => setTimeout(r, 650));
      const aiMsg = await addMessage(sessionId, 'assistant', replyText);
      setMessages((m) => [...m, aiMsg]);
      // refresh top-line stats
      const s = await getSessionStats();
      setStats(s);
    } finally {
      setThinking(false);
      setSending(false);
    }
  };

  const handleReset = async () => {
    if (!sessionId) return;
    await resetChat(sessionId);
    setMessages([]);
  };

  const sidebar = useMemo(() => {
    return (
      <>
        <CommandsPanel
          onReset={handleReset}
        />
        <SessionStats
          sessionsToday={stats.sessionsToday}
          topics={stats.topics}
          avgResponseTimeMs={stats.avgResponseTimeMs}
        />
      </>
    );
  }, [stats]);

  return (
    <LayoutShell sidebar={sidebar}>
      {/* Chat Area */}
      <div className="d-flex flex-column gap-3" style={{ minHeight: '60vh' }}>
        <ChatWindow messages={messages} isThinking={thinking} />
        <MessageInput onSend={handleSend} sending={sending} />
      </div>
    </LayoutShell>
  );
}
