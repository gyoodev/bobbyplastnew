import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  phone: z.string().min(10, "Phone number seems invalid."),
  email: z.string().email("Invalid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
  language: z.string(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const errors = parsed.error.flatten().fieldErrors;
      const errorMessages = Object.values(errors).flat().join(' ');
      return NextResponse.json({ message: `Invalid form data: ${errorMessages}`, errors: errors }, { status: 400 });
    }

    // Here you would typically send an email, save to a database, etc.
    // For this example, we'll just log it and return success.
    console.log('Contact form submitted:', parsed.data);

    return NextResponse.json({ message: 'Thank you for your message! We will get back to you soon.' }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: 'An error occurred while submitting the form.' }, { status: 500 });
  }
}
