
import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import type { ContactFormData } from '@/lib/types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export async function POST(request: Request) {
  if (!supabaseUrl || !supabaseAnonKey) {
    return NextResponse.json({ message: 'Supabase environment variables not set.' }, { status: 500 });
  }
  
  const supabase = createClient(supabaseUrl, supabaseAnonKey);

  try {
    const body: ContactFormData = await request.json();
    
    const { name, phone, email, message, language } = body;

    if (!name || !phone || !email || !message || !language) {
      return NextResponse.json({ message: 'Missing required form fields.' }, { status: 400 });
    }

    const { error } = await supabase
      .from('contact_submissions')
      .insert([
        { name, phone, email, message, language },
      ]);

    if (error) {
      console.error('Supabase error:', error.message);
      return NextResponse.json({ message: 'Error saving submission to database.', error: error.message }, { status: 500 });
    }

    return NextResponse.json({ message: 'Submission successful' }, { status: 200 });

  } catch (err) {
    console.error('API error:', err);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
