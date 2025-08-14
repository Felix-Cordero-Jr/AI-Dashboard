// src/lib/chatService.js
import { supabase } from './supabaseClient';
import { nowIso } from './time';

// Tables expected (suggested):
// - messages: id (uuid), session_id (text), role (text), content (text), created_at (timestamptz)
// - sessions: id (text PK), started_at (timestamptz)
// This file gracefully falls back to in-memory storage if Supabase is not configured.

const memory = {
  sessions: new Map(),
  messages: new Map(), // key: sessionId -> [{id, role, content, created_at}]
};

const ensureMemorySession = (sessionId) => {
  if (!memory.sessions.has(sessionId)) {
    memory.sessions.set(sessionId, { id: sessionId, started_at: nowIso() });
  }
  if (!memory.messages.has(sessionId)) memory.messages.set(sessionId, []);
};

export const createSessionIfNeeded = async (sessionId) => {
  if (!supabase) {
    ensureMemorySession(sessionId);
    return { id: sessionId };
  }
  const { data, error } = await supabase
    .from('sessions')
    .upsert({ id: sessionId, started_at: nowIso() }, { onConflict: 'id' })
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const fetchMessages = async (sessionId) => {
  if (!supabase) {
    ensureMemorySession(sessionId);
    return memory.messages.get(sessionId);
  }
  const { data, error } = await supabase
    .from('messages')
    .select('*')
    .eq('session_id', sessionId)
    .order('created_at', { ascending: true });
  if (error) throw error;
  return data ?? [];
};

export const addMessage = async (sessionId, role, content) => {
  const message = {
    id: crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
    session_id: sessionId,
    role,
    content,
    created_at: nowIso(),
  };

  if (!supabase) {
    ensureMemorySession(sessionId);
    memory.messages.get(sessionId).push(message);
    return message;
  }
  const { data, error } = await supabase
    .from('messages')
    .insert(message)
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const resetChat = async (sessionId) => {
  if (!supabase) {
    memory.messages.set(sessionId, []);
    return;
  }
  const { error } = await supabase.from('messages').delete().eq('session_id', sessionId);
  if (error) throw error;
};

// Basic stats helpers
export const getSessionStats = async () => {
  if (!supabase) {
    // derive from memory
    const sessionsToday = memory.sessions.size;
    const avgResponseTimeMs = 2500; // mock
    const topics = ['Getting Started', 'Billing', 'Account'];
    return { sessionsToday, avgResponseTimeMs, topics };
  }

  // sessions today
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);
  const { data: sessions, error: sErr } = await supabase
    .from('sessions')
    .select('id, started_at')
    .gte('started_at', startOfDay.toISOString());
  if (sErr) throw sErr;

  // naive avg response time from messages (assistant - prior user)
  const { data: msgs, error: mErr } = await supabase
    .from('messages')
    .select('session_id, role, created_at')
    .gte('created_at', startOfDay.toISOString())
    .order('created_at', { ascending: true });
  if (mErr) throw mErr;

  let pairs = 0;
  let total = 0;
  for (let i = 1; i < (msgs?.length ?? 0); i++) {
    const prev = msgs[i - 1];
    const cur = msgs[i];
    if (prev.role === 'user' && cur.role === 'assistant') {
      pairs += 1;
      total += new Date(cur.created_at) - new Date(prev.created_at);
    }
  }
  const avgResponseTimeMs = pairs ? Math.round(total / pairs) : null;

  // very rough "topics" via most frequent bigrams from assistant messages
  const assistantMsgs = (msgs || []).filter((m) => m.role === 'assistant').map((m) => m.content);
  const freq = new Map();
  assistantMsgs.forEach((t) => {
    const words = t.toLowerCase().split(/\s+/).filter(Boolean);
    for (let i = 0; i < words.length - 1; i++) {
      const bigram = `${words[i]} ${words[i + 1]}`;
      freq.set(bigram, (freq.get(bigram) || 0) + 1);
    }
  });
  const topics = [...freq.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([k]) => k.replace(/\b\w/g, (c) => c.toUpperCase()));

  return { sessionsToday: sessions?.length ?? 0, avgResponseTimeMs, topics };
};
