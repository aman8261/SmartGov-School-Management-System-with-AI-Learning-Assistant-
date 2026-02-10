// Supabase Configuration for SmartGov Plus
// Replace with your Supabase project credentials
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://zjvyjjlqmuweuatbizln.supabase.co'; // e.g., https://xxxxx.supabase.co
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpqdnlqamxxbXV3ZXVhdGJpemxuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA1NjM5NjUsImV4cCI6MjA4NjEzOTk2NX0.q4oV9olfYc7y3l6nas9ygIHlrxTalqN4tDKD_xL2AIs'; // Your anon/public key

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
