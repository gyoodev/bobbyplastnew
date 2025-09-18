
import { NextResponse } from 'next/server';
import { auth as serverAuth } from '@/lib/firebase/server';
import { headers } from 'next/headers';
import type { AdminUser } from '@/lib/types';

async function verifyToken(authHeader: string | null) {
    if (!authHeader) {
        throw new Error('No authorization header');
    }
    const token = authHeader.split('Bearer ')[1];
    if (!token) {
        throw new Error('No token found');
    }
    return await serverAuth.verifyIdToken(token);
}

export async function GET(request: Request) {
    try {
        const authHeader = headers().get('Authorization');
        const decodedToken = await verifyToken(authHeader);

        if (!decodedToken.developer && !decodedToken.admin) {
            return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
        }
        
        const listUsersResult = await serverAuth.listUsers();
        const users = listUsersResult.users.map(userRecord => {
            let role: AdminUser['role'] = null;
            if (userRecord.customClaims?.developer) role = 'Developer';
            else if (userRecord.customClaims?.admin) role = 'Admin';
            
            return {
                uid: userRecord.uid,
                email: userRecord.email,
                role: role
            } as AdminUser;
        });

        return NextResponse.json({ users });

    } catch (error: any) {
        console.error("Error fetching users:", error);
        return NextResponse.json({ message: 'Internal Server Error', error: error.message }, { status: 500 });
    }
}
