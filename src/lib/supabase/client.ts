
import { createClient } from '@supabase/supabase-js'

// These are now hardcoded as per the previous attempt to fix the issue.
// The user should have replaced the placeholder values.
const supabaseUrl = 'https://nibznirtpecrenzfuhkl.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5pem5pcnRwZWNyZW56ZnVoa2wiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTc1ODExOTA3OCwiZXhwIjoyMDczNjk1MDc4fQ.Cy6H2DGG7BoVdQ6BsgJ-MSKGoTQ2VZ-P6d0IKvTfueE';


if (!supabaseUrl || !supabaseAnonKey) {
    console.error("Supabase URL and Anon Key are not configured. Please check your environment variables.");
}

export const supabase = createClient(supabaseUrl!, supabaseAnonKey!)
