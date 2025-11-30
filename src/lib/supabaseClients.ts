// Dual Supabase clients configuration for two separate Supabase projects
import { createClient } from '@supabase/supabase-js';

// FIRST PROJECT (Main)
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || "https://wkzjovhlljeaqzoytpeb.supabase.co";
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndrempvdmhsbGplYXF6b3l0cGViIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDkwNDY2MjIsImV4cCI6MjA2NDYyMjYyMn0.mx8PnQJaMochaPbjYUmwzlVNIULM05LUDBIM7OFFjZ8";

// SECOND PROJECT
const SUPABASE_URL_SECOND = import.meta.env.VITE_SUPABASE_URL_SECOND || "https://ykyzviqwscrjjkucorlp.supabase.co";
const SUPABASE_ANON_KEY_SECOND = import.meta.env.VITE_SUPABASE_ANON_KEY_SECOND || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlreXp2aXF3c2NyamprdWNvcmxwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM2NzA1NjcsImV4cCI6MjA3OTI0NjU2N30.sXpyumNFfZ_bqqZt28LOQQjDM040y7R-9-jIXy_KIps";

// Validate first project configuration
if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.error('❌ First Supabase project configuration missing. Please check your environment variables.');
}

// Validate second project configuration
if (!SUPABASE_URL_SECOND || !SUPABASE_ANON_KEY_SECOND) {
  console.error('❌ Second Supabase project configuration missing. Please check your environment variables.');
}

console.log('🔧 Supabase clients initialized:', {
  main: {
    url: SUPABASE_URL,
    key: SUPABASE_ANON_KEY.substring(0, 20) + '...',
  },
  second: {
    url: SUPABASE_URL_SECOND,
    key: SUPABASE_ANON_KEY_SECOND.substring(0, 20) + '...',
  }
});

// Main Supabase client (First Project)
export const supabaseMain = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: localStorage,
    persistSession: true,
    autoRefreshToken: true,
  }
});

// Second Supabase client (Second Project)
export const supabaseSecond = createClient(SUPABASE_URL_SECOND, SUPABASE_ANON_KEY_SECOND, {
  auth: {
    storage: localStorage,
    persistSession: true,
    autoRefreshToken: true,
  }
});

// Export both clients as a convenience object
export const supabaseClients = {
  main: supabaseMain,
  second: supabaseSecond,
};
