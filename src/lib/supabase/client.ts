
import { createClient } from '@supabase/supabase-js'

// ВАЖНО: Заменете 'YOUR_SUPABASE_URL' и 'YOUR_SUPABASE_ANON_KEY' с вашите реални стойности от Supabase.
const supabaseUrl = 'YOUR_SUPABASE_URL'
const supabaseAnonKey = 'YOUR_SUPABASE_ANON_KEY'

if (!supabaseUrl || !supabaseAnonKey || supabaseUrl === 'YOUR_SUPABASE_URL') {
    console.error("Supabase URL and Anon Key are not configured. Please replace the placeholder values in src/lib/supabase/client.ts");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
