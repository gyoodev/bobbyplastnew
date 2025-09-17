
import { createClient } from '@supabase/supabase-js'

// ВАЖНО: Заменете 'YOUR_SUPABASE_URL' и 'YOUR_SUPABASE_ANON_KEY' с вашите реални стойности от Supabase.
const supabaseUrl = 'https://nibznirtpecrenzfuhkl.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1ubXh3aG9obnZ3ZHZqbW9zbWV4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgxMTkwNzgsImV4cCI6MjA3MzY5NTA3OH0.Cy6H2DGG7BoVdQ6BsgJ-MSKGoTQ2VZ-P6d0IKvTfueE'

if (!supabaseUrl || !supabaseAnonKey || supabaseUrl === 'https://nibznirtpecrenzfuhkl.supabase.co') {
    console.error("Supabase URL and Anon Key are not configured. Please replace the placeholder values in src/lib/supabase/client.ts");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
