import { getStorage } from 'firebase/storage';
import app from './firebase';

// Separate from firebase.ts so visitors to the public pages don't download it.
export const storage = getStorage(app);
