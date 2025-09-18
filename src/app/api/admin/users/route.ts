
import { NextResponse } from 'next/server';
import { auth as serverAuth, firestore as serverFirestore } from '@/lib/firebase/server';
import { headers } from 'next/headers';
import type { AdminUser } from '@/lib/types';

async function verifyTokenAndAdmin(authHeader: string | null) {
    if (!authHeader) {
        throw { message: 'No authorization header', status: 401 };
    }
    const token = authHeader.split('Bearer ')[1];
    if (!token) {
        throw { message: 'No token found', status: 401 };
    }
    const decodedToken = await serverAuth.verifyIdToken(token);
    
    const adminDoc = await serverFirestore.collection('admins').doc(decodedToken.uid).get();
    if (!adminDoc.exists || !adminDoc.data()?.is_developer) {
        throw { message: 'Forbidden: User is not a developer.', status: 403 };
    }
    return decodedToken;
}

export async function GET(request: Request) {
    try {
        const authHeader = headers().get('Authorization');
        await verifyTokenAndAdmin(authHeader);
        
        const adminsSnapshot = await serverFirestore.collection('admins').get();
        const users = adminsSnapshot.docs.map(doc => {
            const data = doc.data();
            let role: AdminUser['role'] = null;
            if (data.is_developer) role = 'Developer';
            else if (data.is_admin) role = 'Admin';
            
            return {
                uid: doc.id,
                email: data.email,
                role: role
            } as AdminUser;
        });

        return NextResponse.json({ users });

    } catch (error: any) {
        console.error("Error fetching users:", error);
        const status = error.status || 500;
        const message = error.message || 'Internal Server Error';
        return NextResponse.json({ message, error: error.message || error }, { status });
    }
}
