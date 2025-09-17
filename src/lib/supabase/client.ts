
import { createClient } from '@supabase/supabase-js'

// ВАЖНО: Заменете 'YOUR_SUPABASE_URL' и 'YOUR_SUPABASE_ANON_KEY' с вашите реални стойности от Supabase.
const supabaseUrl = 'https://nibznirtpecrenzfuhkl.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9'

if (!supabaseUrl || !supabaseAnonKey || supabaseUrl === 'https://nibznirtpecrenzfuhkl.supabase.co') {
    console.error("Supabase URL and Anon Key are not configured. Please replace the placeholder values in src/lib/supabase/client.ts");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
