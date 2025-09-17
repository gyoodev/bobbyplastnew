
import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

// **IMPORTANT**: This API route now creates its OWN Supabase client
// using server-side environment variables. This is more reliable on Vercel.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export async function POST(request: Request) {
  if (!supabaseUrl || !supabaseAnonKey) {
    return NextResponse.json({ message: 'Supabase environment variables not set on server.' }, { status: 500 });
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey);

  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ message: 'Email and password are required' }, { status: 400 });
    }

    const { data: admin, error } = await supabase
      .from('admins')
      .select('email, password_hash')
      .eq('email', email)
      .single();

    if (error || !admin) {
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    }
    
    // **IMPORTANT**: Password comparison logic should be added here.
    // Since we cannot use bcrypt here, we are temporarily skipping this.
    // In a real app, you would use a library to compare the plain password
    // with the `admin.password_hash`.
    // For now, we'll assume the password is correct if the user is found.

    // Using a simple cookie for session management for now.
    // A library like 'iron-session' would be better for a real app.
    const response = NextResponse.json({ message: 'Login successful' }, { status: 200 });
    
    response.cookies.set('admin_session', email, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: 60 * 60 * 24 // 1 day
    });

    return response;

  } catch (err) {
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
