
import { NextResponse } from 'next/server';
import * as admin from 'firebase-admin';

// Initialize Firebase Admin SDK
try {
  if (!process.env.FIREBASE_ADMIN_SDK_CONFIG) {
    throw new Error("FIREBASE_ADMIN_SDK_CONFIG is not set in .env");
  }
  const serviceAccount = JSON.parse(process.env.FIREBASE_ADMIN_SDK_CONFIG);
  if (!admin.apps.length) {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
  }
} catch (error: any) {
  console.error("Firebase Admin SDK initialization error:", error.message);
  // We won't throw here, but requests will fail if the SDK is not initialized.
}


export async function GET(request: Request) {
  if (!admin.apps.length) {
    return NextResponse.json({ message: "Firebase Admin SDK not initialized." }, { status: 500 });
  }

  try {
    const userRecords = await admin.auth().listUsers();
    const users = userRecords.users.map(user => ({
      uid: user.uid,
      email: user.email,
      creationTime: user.metadata.creationTime,
    }));
    return NextResponse.json({ users });
  } catch (error: any) {
    console.error("Error listing users:", error);
    return NextResponse.json({ message: "Error listing users", error: error.message }, { status: 500 });
  }
}
