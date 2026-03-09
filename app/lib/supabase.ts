import { createClient } from "@supabase/supabase-js";

/**
 * Server-only Supabase client. Use only in API routes or server code.
 * Uses SUPABASE_SERVICE_ROLE_KEY — never import this file from client components.
 */
function getSupabase() {
  const url = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    return null;
  }

  return createClient(url, serviceRoleKey, {
    auth: { persistSession: false },
  });
}

export { getSupabase };
