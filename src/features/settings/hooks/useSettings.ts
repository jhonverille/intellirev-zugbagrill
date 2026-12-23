import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { defaultSettings } from '../defaults';
import { settingsService } from '../services/settingsService';
import type { SiteSettings } from '../types';

export const useSettings = () => {
    const queryClient = useQueryClient();

    const { data, isLoading, isError } = useQuery({
        queryKey: ['siteSettings'],
        queryFn: () => settingsService.getSettings(),
    });

    const updateSettingsMutation = useMutation({
        mutationFn: (newSettings: SiteSettings) => settingsService.updateSettings(newSettings),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['siteSettings'] });
        },
    });

    // Undefined while loading, so pages don't flash the defaults before the saved details arrive.
    const settings: SiteSettings | undefined = isLoading ? undefined : { ...defaultSettings, ...data };

    return {
        settings,
        isLoading,
        isError,
        updateSettings: updateSettingsMutation.mutateAsync,
        isUpdating: updateSettingsMutation.isPending,
    };
};
