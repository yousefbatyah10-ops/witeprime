import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey || supabaseUrl.includes('your-project-id')) {
  console.warn(
    'Supabase Client Warning: VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY is not configured in your .env file. ' +
    'Please set these variables to connect your forms and authentication to Supabase.'
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
