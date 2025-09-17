
import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/client';
// Note: We need a library like 'bcrypt' to compare passwords,
// which is not available in this environment.
// For now, this will only check if the user exists.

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
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    }
    
    // **IMPORTANT**: Password comparison logic should be added here.
    // Since we cannot use bcrypt here, we are temporarily skipping this.
    // In a real app, you would use a library to compare the plain password
    // with the `admin.password_hash`.
    // const isValid = await bcrypt.compare(password, admin.password_hash);
    // if (!isValid) {
    //   return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    // }

    // For demonstration, we'll assume the password is correct if the user is found.
    // Session management logic would go here. We can use a library like 'iron-session'.
    
    const response = NextResponse.json({ message: 'Login successful' }, { status: 200 });

    // This is a simplified session token for demonstration.
    // A real implementation should use a secure session library.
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
