// src/lib/supportService.js
import { supabase } from '@/lib/supabaseClient';
import { nowIso } from '@/lib/time';

// Expected Supabase table: tickets
// Columns: id (uuid), name (text), email (text), subject (text), message (text),
//          status (text, default 'open'), created_at (timestamptz)
const memory = { tickets: [] };

export async function submitTicket({ name, email, subject, message }) {
  const ticket = {
    id: crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
    name,
    email,
    subject,
    message,
    status: 'open',
    created_at: nowIso(),
  };

  if (!supabase) {
    // In-memory fallback for local dev without env vars
    memory.tickets.push(ticket);
    return { data: ticket, error: null };
  }

  const { data, error } = await supabase.from('tickets').insert(ticket).select().single();
  return { data, error };
}
