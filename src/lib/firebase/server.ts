
import "server-only";
import * as admin from 'firebase-admin';
import { config } from 'dotenv';

// Force load .env file
config();

// Check if the service account key is available
if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY && !admin.apps.length) {
  try {
    const serviceAccount = JSON.parse(
      process.env.FIREBASE_SERVICE_ACCOUNT_KEY as string
    );
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
  } catch (e) {
    console.error("Failed to parse FIREBASE_SERVICE_ACCOUNT_KEY. Make sure it's a valid JSON string.", e);
  }
}

// Check if admin is initialized before exporting
const isFirebaseAdminInitialized = admin.apps.length > 0;

export const auth = isFirebaseAdminInitialized ? admin.auth() : null;
export const firestore = isFirebaseAdminInitialized ? admin.firestore() : null;
