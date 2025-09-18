
import { initializeApp, getApps, getApp, cert, App } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';

const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_KEY
  ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY)
  : undefined;

let app: App;

if (getApps().length === 0) {
    if (serviceAccount) {
        app = initializeApp({
            credential: cert(serviceAccount)
        });
    } else {
        // Initialize without credentials if service account is not available.
        // This might be the case in some environments (like build environments)
        // where server-side functionality is not needed at build time.
        // API routes that depend on this will fail at runtime if the key is still not provided.
        app = initializeApp();
    }
} else {
    app = getApp();
}

const firestore = getFirestore(app);
const auth = getAuth(app);

export { app, firestore, auth };
