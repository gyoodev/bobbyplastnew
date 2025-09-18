
import { NextResponse } from 'next/server';
import { firestore } from '@/lib/firebase/client';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import type { OfferRequestFormData } from '@/lib/types';

export async function POST(request: Request) {
  try {
    const body: OfferRequestFormData = await request.json();
    
    const { name, phone, email, service, message, language } = body;

    if (!name || !phone || !email || !message || !language || !service) {
      return NextResponse.json({ message: 'Missing required form fields.' }, { status: 400 });
    }

    await addDoc(collection(firestore, 'offer_submissions'), {
      name,
      phone,
      email,
      service,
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

    