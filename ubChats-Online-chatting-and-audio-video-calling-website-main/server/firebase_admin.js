const admin = require("firebase-admin");

try {
  const serviceAccount = require("./ub-chats-firebase-adminsdk-poj1a-7800a81a62.json");
  
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
  
  console.log("✅ Firebase Admin SDK initialized successfully");
} catch (error) {
  console.error("❌ Firebase initialization failed:", error.message);
  
  // Fallback for development - use environment variables if available
  if (process.env.FIREBASE_PROJECT_ID && process.env.FIREBASE_CLIENT_EMAIL && process.env.FIREBASE_PRIVATE_KEY) {
    try {
      admin.initializeApp({
        credential: admin.credential.cert({
          projectId: process.env.FIREBASE_PROJECT_ID,
          clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
          privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
        }),
      });
      console.log("✅ Firebase initialized with environment variables");
    } catch (fallbackError) {
      console.error("❌ Firebase fallback initialization also failed:", fallbackError.message);
      process.exit(1);
    }
  } else {
    console.error("❌ No valid Firebase configuration available");
    console.log("Please ensure the service account key file exists or set environment variables:");
    console.log("- FIREBASE_PROJECT_ID");
    console.log("- FIREBASE_CLIENT_EMAIL"); 
    console.log("- FIREBASE_PRIVATE_KEY");
    process.exit(1);
  }
}

module.exports = admin;
