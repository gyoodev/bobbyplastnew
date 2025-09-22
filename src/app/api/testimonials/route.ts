
import { NextResponse } from 'next/server';
import { firestore } from '@/lib/firebase/client';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

async function validateRecaptcha(token: string): Promise<boolean> {
    const secretKey = process.env.RECAPTCHA_SECRET_KEY;
    if (!secretKey) {
        console.error("RECAPTCHA_SECRET_KEY is not set.");
        return false;
    }
    const verificationUrl = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${token}`;
    try {
        const response = await fetch(verificationUrl, { method: 'POST' });
        const data: { success: boolean; score: number; } = await response.json();
        return data.success && data.score >= 0.5;
    } catch (error) {
        console.error("reCAPTCHA verification request failed:", error);
        return false;
    }
}


export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const { name, email, rating, message, recaptchaToken } = body;

    if (!recaptchaToken || !(await validateRecaptcha(recaptchaToken))) {
      return NextResponse.json({ message: 'ReCaptcha validation failed.' }, { status: 403 });
    }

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
