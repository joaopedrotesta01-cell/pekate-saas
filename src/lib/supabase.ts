import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://xkidyyedblnbfatwggoc.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhraWR5eWVkYmxuYmZhdHdnZ29jIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU1NDg5NjQsImV4cCI6MjA3MTEyNDk2NH0.HK5_GwICsuP8-bjBt7uBoticLSozHQ-wE1dZU5KMTSEU';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

