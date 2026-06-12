import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string

if (!supabaseUrl || !supabaseAnonKey) {
  // Log clearly for the developer without crashing the app — use `vercel dev` to inject credentials
  console.error(
    '[Birdiecare] Missing Supabase env vars. Run `vercel dev` to load credentials from Vercel dashboard. ' +
    'Auth calls will fail until credentials are present.',
  )
}

// Fallback URL keeps createClient from throwing on an empty string
export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key',
)
