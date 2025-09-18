
import { NextResponse } from 'next/server';
import { auth as serverAuth } from '@/lib/firebase/server';
import { headers } from 'next/headers';
import type { AdminUser, UserRole } from '@/lib/types';

async function verifyTokenAndAdmin(authHeader: string | null) {
    if (!authHeader) {
        throw { message: 'No authorization header', status: 401 };
    }
    const token = authHeader.split('Bearer ')[1];
    if (!token) {
        throw { message: 'No token found', status: 401 };
    }
    const decodedToken = await serverAuth.verifyIdToken(token);
    if (!decodedToken.admin && !decodedToken.developer) {
        throw { message: 'Forbidden: User is not an admin or developer.', status: 403 };
    }
    return decodedToken;
}

export async function GET(request: Request) {
    try {
        const authHeader = headers().get('Authorization');
        await verifyTokenAndAdmin(authHeader);
        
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
        const status = error.status || 500;
        const message = error.message || 'Internal Server Error';
        return NextResponse.json({ message, error: error.message || error }, { status });
    }
}
