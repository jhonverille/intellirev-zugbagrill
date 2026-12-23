import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
    projectId: "zugba-grill-web",
    appId: "1:498009391540:web:b46fd51be84ea13fdab2e1",
    storageBucket: "zugba-grill-web.firebasestorage.app",
    apiKey: "AIzaSyAV0zBDqrYTbqxJLZADkfri-EA_YX27fy0",
    authDomain: "zugba-grill-web.firebaseapp.com",
    messagingSenderId: "498009391540"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
