import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { settingsService } from '../services/settingsService';
import type { SiteSettings } from '../types';

export const useSettings = () => {
    const queryClient = useQueryClient();

    const { data: settings, isLoading } = useQuery({
        queryKey: ['siteSettings'],
        queryFn: () => settingsService.getSettings(),
    });

    const updateSettingsMutation = useMutation({
        mutationFn: (newSettings: SiteSettings) => settingsService.updateSettings(newSettings),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['siteSettings'] });
        },
    });

    return {
        settings,
        isLoading,
        updateSettings: updateSettingsMutation.mutateAsync,
        isUpdating: updateSettingsMutation.isPending,
    };
};
