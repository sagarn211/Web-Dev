const admin = require("firebase-admin");

// Initialize Firebase Admin
// Note: In production, you should provide the service account key.
// You can use a JSON file or environment variables.
try {
    if (!admin.apps.length) {
        admin.initializeApp({
            credential: admin.credential.cert({
                projectId: process.env.FIREBASE_PROJECT_ID,
                clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
                // Replace escaped newlines in private key
                privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
            }),
        });
        console.log("Firebase Admin initialized");
    }
} catch (error) {
    console.error("Firebase Admin initialization error:", error.message);
}

/**
 * Verifies a Firebase ID token and returns the decoded token.
 * @param {string} idToken - The Firebase ID token from the frontend.
 * @returns {Promise<Object>} - Decoded token.
 */
module.exports.verifyFirebaseToken = async (idToken) => {
    try {
        const decodedToken = await admin.auth().verifyIdToken(idToken);
        return decodedToken;
    } catch (error) {
        throw new Error("Invalid Firebase token");
    }
};
