import admin from 'firebase-admin';
import { env } from '../../config/env.js';
export function getFirebaseAdminApp() {
    if (admin.apps.length > 0) {
        return admin.app();
    }
    return admin.initializeApp({
        projectId: env.FIREBASE_PROJECT_ID
    });
}
export const firebaseAdmin = getFirebaseAdminApp();
export const firestore = firebaseAdmin.firestore();
export const auth = firebaseAdmin.auth();
