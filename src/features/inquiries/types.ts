export interface Inquiry {
    id: string;
    fullName: string;
    email: string;
    message: string;
    status: 'new' | 'contacted' | 'closed';
    createdAt: number;
}

export type NewInquiry = Omit<Inquiry, 'id' | 'status' | 'createdAt'>;
