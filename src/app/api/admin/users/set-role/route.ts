
import { NextResponse } from 'next/server';
import { auth as serverAuth, firestore as serverFirestore } from '@/lib/firebase/server';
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

        const adminDoc = await serverFirestore.collection('admins').doc(decodedToken.uid).get();
        if (!adminDoc.exists || !adminDoc.data()?.is_developer) {
            return NextResponse.json({ message: 'Forbidden: Only developers can set roles.' }, { status: 403 });
        }
        
        const { uid, role, email } = await request.json() as { uid: string, role: UserRole | 'None', email?: string };

        if (!uid) {
            return NextResponse.json({ message: 'User ID is required' }, { status: 400 });
        }
        
        const userAdminRef = serverFirestore.collection('admins').doc(uid);

        if (role === 'None') {
            await userAdminRef.delete();
            return NextResponse.json({ message: `Admin rights removed for user ${uid}.` });
        }

        const dataToSet: { email?: string; is_admin: boolean; is_developer: boolean } = {
            is_admin: role === 'Admin' || role === 'Developer',
            is_developer: role === 'Developer',
        };

        if (email) {
            dataToSet.email = email;
        }

        await userAdminRef.set(dataToSet, { merge: true });

        return NextResponse.json({ message: `Role '${role}' set successfully for user ${uid}.` });

    } catch (error: any) {
        console.error("Error setting user role:", error);
        let status = 500;
        let message = 'Internal Server Error';

        if (error.code === 'auth/id-token-expired' || error.code === 'auth/argument-error') {
            status = 401;
            message = 'Unauthorized';
        }
        
        return NextResponse.json({ message, error: error.message }, { status });
    }
}
