
import { NextResponse } from 'next/server';
import { collection, getDocs } from "firebase/firestore";
import { firestore } from '@/lib/firebase/client';
// This API route is problematic as it would expose all users.
// For now, we will disable it to avoid security issues and errors.
// A proper implementation would require server-side authentication checks
// which are outside the current scope.

export async function GET(request: Request) {
    // This functionality is temporarily disabled.
    // In a real-world scenario, you would list users using the Admin SDK
    // but only after verifying that the calling user is an administrator.
    // This would typically be done via a custom token or a server-side session.
    console.warn("Listing Firebase Auth users from a client-facing API route is insecure and has been disabled.");
    return NextResponse.json({ users: [] });
}
