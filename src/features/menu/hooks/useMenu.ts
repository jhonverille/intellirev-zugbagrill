import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { menuService } from '../services/menuService';
import type { MenuItem, NewMenuItem } from '../types';

export const useMenu = () => {
    const queryClient = useQueryClient();

    const { data: menuItems = [], isLoading, error } = useQuery({
        queryKey: ['menuItems'],
        queryFn: () => menuService.getMenuItems(),
    });

    const addMutation = useMutation({
        mutationFn: ({ item, file }: { item: NewMenuItem; file?: File }) =>
            menuService.addMenuItem(item, file),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['menuItems'] });
        },
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, updates, file }: { id: string; updates: Partial<MenuItem>; file?: File }) =>
            menuService.updateMenuItem(id, updates, file),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['menuItems'] });
        },
    });

    const deleteMutation = useMutation({
        mutationFn: ({ id, imageUrl }: { id: string; imageUrl?: string }) =>
            menuService.deleteMenuItem(id, imageUrl),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['menuItems'] });
        },
    });

    return {
        menuItems,
        isLoading,
        error,
        addMenuItem: addMutation.mutateAsync,
        updateMenuItem: updateMutation.mutateAsync,
        deleteMenuItem: deleteMutation.mutateAsync,
        isAdding: addMutation.isPending,
        isUpdating: updateMutation.isPending,
        isDeleting: deleteMutation.isPending,
    };
};
