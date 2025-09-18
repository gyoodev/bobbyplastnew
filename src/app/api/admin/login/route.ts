
import { NextResponse } from 'next/server';
import { auth } from '@/lib/firebase/client';
import { signInWithEmailAndPassword } from 'firebase/auth';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ message: 'Email and password are required' }, { status: 400 });
    }

    // This is a client-side sign-in, which is not ideal for a server route.
    // However, without a backend SDK, this is a way to validate credentials.
    // A more secure approach would be to use Firebase Admin SDK on a dedicated backend.
    await signInWithEmailAndPassword(auth, email, password);

    // If signInWithEmailAndPassword does not throw, credentials are valid.
    // The actual session management will be handled on the client-side by Firebase SDK.
    // This route's purpose is now mainly to validate credentials before redirecting.
    
    // We can't set a server-side cookie in a way that the client-side SDK will understand.
    // The client-side will observe the auth state change and handle the session.
    return NextResponse.json({ message: 'Login successful' }, { status: 200 });

  } catch (error: any) {
    console.error('API login error:', error);
    let message = 'Invalid credentials';
    if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
        message = 'Invalid credentials';
    } else {
        message = error.message;
    }
    return NextResponse.json({ message }, { status: 401 });
  }
}
