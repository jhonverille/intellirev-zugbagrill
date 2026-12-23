import { doc, getDoc, setDoc } from 'firebase/firestore/lite';
import { db } from '@/lib/firebase';
import type { SiteSettings } from '../types';

const SETTINGS_DOC = 'settings/general';

export const settingsService = {
    async getSettings(): Promise<SiteSettings | null> {
        const docRef = doc(db, SETTINGS_DOC);
        const snapshot = await getDoc(docRef);
        if (snapshot.exists()) {
            return snapshot.data() as SiteSettings;
        }
        return null;
    },

    async updateSettings(settings: SiteSettings): Promise<void> {
        const docRef = doc(db, SETTINGS_DOC);
        await setDoc(docRef, settings, { merge: true });
    }
};
