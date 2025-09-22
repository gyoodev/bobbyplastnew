
import { NextResponse } from 'next/server';
import { firestore } from '@/lib/firebase/client';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

async function validateRecaptcha(token: string): Promise<boolean> {
    const secretKey = process.env.RECAPTCHA_SECRET_KEY;
    if (!secretKey) {
        console.error("RECAPTCHA_SECRET_KEY is not set.");
        return false; // Or handle this as a server configuration error
    }

    const verificationUrl = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${token}`;

    try {
        const response = await fetch(verificationUrl, { method: 'POST' });
        const data: { success: boolean; score: number; } = await response.json();
        return data.success && data.score >= 0.5; // Adjust score threshold as needed
    } catch (error) {
        console.error("reCAPTCHA verification request failed:", error);
        return false;
    }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const { name, phone, email, message, language, recaptchaToken } = body;

    if (!recaptchaToken || !(await validateRecaptcha(recaptchaToken))) {
      return NextResponse.json({ message: 'ReCaptcha validation failed.' }, { status: 403 });
    }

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
