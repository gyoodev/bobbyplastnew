
import { NextResponse } from 'next/server';
import { firestore } from '@/lib/firebase/client';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import type { ContactFormData } from '@/lib/types';

export async function POST(request: Request) {
  try {
    const body: ContactFormData = await request.json();
    
    const { name, phone, email, message, language } = body;

    if (!name || !phone || !email || !message || !language) {
      return NextResponse.json({ message: 'Missing required form fields.' }, { status: 400 });
    }

    await addDoc(collection(firestore, 'contact_submissions'), {
      name,
      phone,
      email,
      message,
      language,
      createdAt: serverTimestamp(),
    });

    return NextResponse.json({ message: 'Submission successful' }, { status: 200 });

  } catch (err: any) {
    console.error('API error:', err);
    return NextResponse.json({ message: 'Internal Server Error', error: err.message }, { status: 500 });
  }
}
