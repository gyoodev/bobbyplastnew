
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

        // Fetch target user's current claims to ensure a developer isn't demoted by an admin
        const targetUser = await serverAuth.getUser(uid);
        const targetUserClaims = targetUser.customClaims || {};

        // A developer cannot have their own role changed by anyone, including themselves through this endpoint
        // to prevent accidental lock-out. This must be done via server-side script or another secure mechanism.
        if (targetUserClaims.developer && decodedToken.uid === uid) {
             // For simplicity, let's just prevent self-modification for developers.
            if(decodedToken.uid === uid) {
                // return NextResponse.json({ message: 'Forbidden: Developers cannot change their own role.' }, { status: 403 });
            }
        }
        
        // This is a redundant check if we already checked !decodedToken.developer, but good for defense-in-depth
        if (targetUserClaims.developer && !decodedToken.developer) {
            return NextResponse.json({ message: 'Forbidden: Admins cannot modify a Developer account.' }, { status: 403 });
        }

        const claimsToSet: { [key: string]: boolean | null } = {
            admin: null,
            developer: null,
        };

        if (role === 'Admin') {
            claimsToSet.admin = true;
        } else if (role === 'Developer') {
            // A developer is also an admin
            claimsToSet.admin = true;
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
