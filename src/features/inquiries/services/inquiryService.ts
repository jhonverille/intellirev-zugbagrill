import { collection, addDoc, getDocsFromServer, query, orderBy, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Inquiry, NewInquiry } from '../types';

const INQUIRIES_COLLECTION = 'inquiries';

export const inquiryService = {
    async createInquiry(inquiry: NewInquiry): Promise<string> {
        const docRef = await addDoc(collection(db, INQUIRIES_COLLECTION), {
            ...inquiry,
            status: 'new',
            createdAt: Date.now(),
        });
        return docRef.id;
    },

    async getInquiries(): Promise<Inquiry[]> {
        const q = query(collection(db, INQUIRIES_COLLECTION), orderBy('createdAt', 'desc'));
        // getDocs returns an empty list when offline, which would look like an empty inbox.
        const snapshot = await getDocsFromServer(q);
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        } as Inquiry));
    },

    async updateStatus(id: string, status: Inquiry['status']): Promise<void> {
        const docRef = doc(db, INQUIRIES_COLLECTION, id);
        await updateDoc(docRef, { status });
    },

    async deleteInquiry(id: string): Promise<void> {
        const docRef = doc(db, INQUIRIES_COLLECTION, id);
        await deleteDoc(docRef);
    }
};
