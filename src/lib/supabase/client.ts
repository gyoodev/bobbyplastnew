
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://nibznirtpecrenzfuhkl.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1ubXh3aG9obnZ3ZHZqbW9zbWV4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgxMTkwNzgsImV4cCI6MjA3MzY5NTA3OH0.Cy6H2DGG7BoVdQ6BsgJ-MSKGoTQ2VZ-P6d0IKvTfueE'

if (!supabaseUrl || !supabaseAnonKey) {
    console.error("Supabase URL and Anon Key are not configured. Please check your environment variables.");
}

export const supabase = createClient(supabaseUrl!, supabaseAnonKey!)
