import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { inquiryService } from '../services/inquiryService';
import type { NewInquiry, Inquiry } from '../types';

// Public: sends an inquiry without loading existing ones.
export const useCreateInquiry = () => {
    const queryClient = useQueryClient();

    const createMutation = useMutation({
        mutationFn: (inquiry: NewInquiry) => inquiryService.createInquiry(inquiry),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['inquiries'] });
        },
    });

    return {
        createInquiry: createMutation.mutateAsync,
        isCreating: createMutation.isPending,
    };
};

// Admin only: loads every customer inquiry. Do not use on public pages.
export const useInquiries = () => {
    const queryClient = useQueryClient();

    const { data: inquiries = [], isLoading } = useQuery({
        queryKey: ['inquiries'],
        queryFn: () => inquiryService.getInquiries(),
    });

    const updateStatusMutation = useMutation({
        mutationFn: ({ id, status }: { id: string; status: Inquiry['status'] }) =>
            inquiryService.updateStatus(id, status),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['inquiries'] });
        },
    });

    const deleteMutation = useMutation({
        mutationFn: (id: string) => inquiryService.deleteInquiry(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['inquiries'] });
        },
    });

    return {
        inquiries,
        isLoading,
        updateInquiryStatus: updateStatusMutation.mutateAsync,
        deleteInquiry: deleteMutation.mutateAsync,
    };
};
