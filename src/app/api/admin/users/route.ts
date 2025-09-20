
import { NextResponse } from 'next/server';
import { firestore as serverFirestore } from '@/lib/firebase/server';
import type { AdminUser } from '@/lib/types';

// This API route is no longer necessary as the client can now read the 'admins' collection
// directly, thanks to more permissive security rules. The logic has been moved to the
// AdminsPage component for a more direct and efficient implementation.
// We are keeping the file to avoid breaking potential imports, but it's not used.

export async function GET(request: Request) {
    return NextResponse.json({ message: "This API endpoint is deprecated." }, { status: 410 });
}
