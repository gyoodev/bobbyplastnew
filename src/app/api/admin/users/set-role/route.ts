
import { NextResponse } from 'next/server';
import { auth as serverAuth } from '@/lib/firebase/server';
import { headers } from 'next/headers';
import type { UserRole } from '@/lib/types';

export async function POST(request: Request) {
    const authHeader = headers().get('Authorization');
    if (!authHeader) {
        return NextResponse.json({ message: 'No authorization header' }, { status: 401 });
    }

    try {
        const token = authHeader.split('Bearer ')[1];
        const decodedToken = await serverAuth.verifyIdToken(token);

        const { uid, role } = await request.json() as { uid: string, role: UserRole | null };

        if (!uid) {
            return NextResponse.json({ message: 'User ID is required' }, { status: 400 });
        }
        
        // Security check: Only developers can set roles.
        if (!decodedToken.developer) {
            return NextResponse.json({ message: 'Forbidden: Only developers can set roles.' }, { status: 403 });
        }
        
        const claimsToSet: { [key: string]: boolean | null } = {
            admin: null,
            developer: null,
        };

        if (role === 'Developer') {
            claimsToSet.developer = true;
            claimsToSet.admin = true;
        } else if (role === 'Admin') {
            claimsToSet.admin = true;
            claimsToSet.developer = null; // Ensure developer is not set
        }

        await serverAuth.setCustomUserClaims(uid, claimsToSet);
        
        // This forces the client to refresh the token and get the new claims
        await serverAuth.revokeRefreshTokens(uid);

        return NextResponse.json({ message: `Role '${role || 'None'}' set successfully for user ${uid}.` });

    } catch (error: any) {
        console.error("Error setting custom claim:", error);
        let status = 500;
        let message = 'Internal Server Error';

        if (error.code === 'auth/id-token-expired' || error.code === 'auth/argument-error') {
            status = 401;
            message = 'Unauthorized';
        } else if (error.code === 'auth/user-not-found') {
            status = 404;
            message = 'User not found';
        }
        
        return NextResponse.json({ message, error: error.message }, { status });
    }
}
