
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
        
        // Fetch target user's current claims
        const targetUser = await serverAuth.getUser(uid);
        const targetUserClaims = targetUser.customClaims || {};

        // Security check: Admins cannot change Developers
        if (targetUserClaims.developer && !decodedToken.developer) {
            return NextResponse.json({ message: 'Forbidden: Admins cannot modify a Developer account.' }, { status: 403 });
        }
        
        // Only developers can set roles
        if (!decodedToken.developer) {
            return NextResponse.json({ message: 'Forbidden: Only developers can set roles.' }, { status: 403 });
        }

        const claimsToSet: { [key: string]: boolean | null } = {
            admin: null,
            developer: null,
        };

        if (role === 'Admin') {
            claimsToSet.admin = true;
        } else if (role === 'Developer') {
            claimsToSet.developer = true;
        }

        await serverAuth.setCustomUserClaims(uid, claimsToSet);
        
        // After setting a claim, it's a good practice to inform that tokens need to be refreshed on the client.
        // The client-side logic should handle this.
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
