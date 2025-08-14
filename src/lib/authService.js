// src/lib/authService.js
import { supabase } from '@/lib/supabaseClient';

export const signInWithPassword = async ({ email, password }) => {
  if (!supabase) throw new Error('Supabase client not initialized');
  return await supabase.auth.signInWithPassword({ email, password });
};

export const sendMagicLink = async ({ email, redirectTo }) => {
  if (!supabase) throw new Error('Supabase client not initialized');
  return await supabase.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: redirectTo },
  });
};

export const signInWithOAuth = async ({ provider, redirectTo }) => {
  if (!supabase) throw new Error('Supabase client not initialized');
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: { redirectTo },
  });
  return { data, error };
};

export const signOut = async () => {
  if (!supabase) throw new Error('Supabase client not initialized');
  return await supabase.auth.signOut();
};

export const getSession = async () => {
  if (!supabase) throw new Error('Supabase client not initialized');
  return await supabase.auth.getSession();
};
