import admin from 'firebase-admin';

if (!admin.apps.length) {
    admin.initializeApp({
        credential: admin.credential.cert({
            projectId: process.env.FIREBASE_PROJECT_ID,
            clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
            privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\n/g, ''),
        }),
    });
}

export async function decodeFirebaseToken(req, res, next) {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.split(' ')[1] : null;
    if (!token) return res.status(401).json({ message: 'Missing Authorization Bearer token' });
    try {
        const decoded = await admin.auth().verifyIdToken(token, true); // checks
        revocation
        req.firebaseUser = decoded; // contains uid, phone_number, etc.
        next();
    } catch (e) {
        console.error('verifyIdToken error', e);
        res.status(401).json({ message: 'Invalid or expired token' });
    }
}
