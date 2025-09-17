
import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/client';

export async function POST(request: Request) {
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
      console.error('Supabase error or admin not found:', error);
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    }
    
    // **IMPORTANT**: Password comparison logic should be added here.
    // For now, we'll assume the password is correct if the user is found.
    // A production app should use a library like bcrypt to compare the
    // plain password with the `admin.password_hash`.
    if (admin.password_hash !== password) {
        // This is an insecure comparison. Replace with bcrypt.
        return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    }

    const response = NextResponse.json({ message: 'Login successful' }, { status: 200 });
    
    // Using a simple cookie for session management.
    response.cookies.set('admin_session', email, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: 60 * 60 * 24 // 1 day
    });

    return response;

  } catch (err) {
    console.error('API login error:', err);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
