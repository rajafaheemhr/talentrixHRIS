// Firebase configuration placeholder for future implementation
// Currently using JWT-based authentication with local storage

export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "",
  authDomain: `${import.meta.env.VITE_FIREBASE_PROJECT_ID || "talentrix"}.firebaseapp.com`,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "",
  storageBucket: `${import.meta.env.VITE_FIREBASE_PROJECT_ID || "talentrix"}.firebasestorage.app`,
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "",
};

// Placeholder exports for future Firebase integration
export const auth = null;
export const storage = null;
export const firestore = null;

export default null;
