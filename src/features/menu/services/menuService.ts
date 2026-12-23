import {
    collection,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    getDocs,
    query,
    orderBy
} from 'firebase/firestore/lite';
import { db } from '@/lib/firebase';
import type { MenuItem, NewMenuItem } from '../types';

const MENU_COLLECTION = 'menuItems';

// Only admins change photos, so the public menu doesn't load this.
const loadStorage = async () => {
    const [sdk, { storage }] = await Promise.all([import('firebase/storage'), import('@/lib/storage')]);
    return { ...sdk, storage };
};

export const menuService = {
    async getMenuItems(): Promise<MenuItem[]> {
        const q = query(collection(db, MENU_COLLECTION), orderBy('order', 'asc'));
        const snapshot = await getDocs(q);
        return snapshot.docs.map((doc: any) => ({
            id: doc.id,
            ...doc.data()
        } as MenuItem));
    },

    async addMenuItem(item: NewMenuItem, imageFile?: File): Promise<string> {
        let imageUrl = '';

        if (imageFile) {
            imageUrl = await this.uploadImage(imageFile);
        }

        const docRef = await addDoc(collection(db, MENU_COLLECTION), {
            ...item,
            imageUrl,
            createdAt: Date.now(),
        });

        return docRef.id;
    },

    async updateMenuItem(id: string, updates: Partial<MenuItem>, imageFile?: File): Promise<void> {
        let imageUrl = updates.imageUrl;

        if (imageFile) {
            imageUrl = await this.uploadImage(imageFile);
            // Optional: Delete old image if it exists and is different
        }

        const docRef = doc(db, MENU_COLLECTION, id);
        await updateDoc(docRef, {
            ...updates,
            imageUrl,
        });
    },

    async deleteMenuItem(id: string, imageUrl?: string): Promise<void> {
        if (imageUrl) {
            try {
                const { storage, ref, deleteObject } = await loadStorage();
                const imageRef = ref(storage, imageUrl);
                await deleteObject(imageRef);
            } catch (err) {
                console.error('Error deleting image:', err);
            }
        }
        await deleteDoc(doc(db, MENU_COLLECTION, id));
    },

    async uploadImage(file: File): Promise<string> {
        const { storage, ref, uploadBytes, getDownloadURL } = await loadStorage();
        const storageRef = ref(storage, `menu/${Date.now()}_${file.name}`);
        const snapshot = await uploadBytes(storageRef, file);
        return getDownloadURL(snapshot.ref);
    }
};
