
import { NextResponse } from 'next/server';

// This API route is no longer necessary as the client can now write to the 'admins' collection
// directly, thanks to security rules that verify if the user is a developer.
// The logic has been moved to the AdminsPage component for a more direct and efficient implementation.
// We are keeping the file to avoid breaking potential imports, but it's not used.

export async function POST(request: Request) {
    return NextResponse.json({ message: "This API endpoint is deprecated." }, { status: 410 });
}
