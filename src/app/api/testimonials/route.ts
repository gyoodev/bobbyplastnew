
import { NextResponse } from 'next/server';
import { firestore } from '@/lib/firebase/client';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import type { TestimonialSubmissionFormData } from '@/lib/types';

export async function POST(request: Request) {
  try {
    const body: TestimonialSubmissionFormData = await request.json();
    
    const { name, email, rating, message } = body;

    if (!name || !email || !message || rating === undefined) {
      return NextResponse.json({ message: 'Missing required form fields.' }, { status: 400 });
    }

     if (rating < 1 || rating > 5) {
      return NextResponse.json({ message: 'Invalid rating value.' }, { status: 400 });
    }

    await addDoc(collection(firestore, 'testimonial_submissions'), {
      name,
      email,
      rating,
      message,
      createdAt: serverTimestamp(),
    });

    return NextResponse.json({ message: 'Submission successful' }, { status: 200 });

  } catch (err: any) {
    console.error('API error:', err);
    return NextResponse.json({ message: 'Internal Server Error', error: err.message }, { status: 500 });
  }
}
