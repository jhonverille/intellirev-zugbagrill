import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore/lite';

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

// The lite version is much smaller. It has no offline cache or live updates, which this site doesn't use.
export const db = getFirestore(app);

export default app;
