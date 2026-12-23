import { getAuth } from 'firebase/auth';
import app from './firebase';

// Separate from firebase.ts so visitors to the public pages don't download it.
export const auth = getAuth(app);
