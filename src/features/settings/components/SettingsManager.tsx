import { useState } from 'react';
import { Alert, Box, Button, CircularProgress, Paper, TextField, Typography } from '@mui/material';
import { useSettings } from '../hooks/useSettings';
import type { SiteSettings } from '../types';

const fields: { name: keyof SiteSettings; label: string; maxLength: number; rows?: number; type?: string; help?: string }[] = [
    { name: 'tagline', label: 'Tagline', maxLength: 200, help: 'Shown under the name at the bottom of every page.' },
    { name: 'address', label: 'Address', maxLength: 300, rows: 2 },
    { name: 'phone', label: 'Phone', maxLength: 50 },
    { name: 'email', label: 'Email', maxLength: 320, type: 'email' },
    { name: 'openingHours', label: 'Opening hours', maxLength: 500, rows: 3, help: 'Put each line of hours on its own row.' },
];

export const SettingsManager = () => {
    const { settings, isError } = useSettings();

    // Saving over details that failed to load would replace them with the defaults.
    if (isError) {
        return (
            <Alert severity="error" sx={{ borderRadius: 0 }}>
                Settings could not be loaded. Check your connection, then reload the page.
            </Alert>
        );
    }

    if (!settings) return <CircularProgress />;

    return <SettingsForm initialSettings={settings} />;
};

const SettingsForm = ({ initialSettings }: { initialSettings: SiteSettings }) => {
    const { updateSettings, isUpdating } = useSettings();
    const [formData, setFormData] = useState<SiteSettings>(initialSettings);
    const [result, setResult] = useState<'saved' | 'failed' | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setResult(null);
        try {
            await updateSettings(formData);
            setResult('saved');
        } catch (err) {
            console.error('Error saving settings:', err);
            setResult('failed');
        }
    };

    return (
        <Box>
            <Typography variant="h5" component="h1" sx={{ fontFamily: 'var(--font-heading)', mb: 1 }}>SITE SETTINGS</Typography>
            <Typography sx={{ color: '#aaa', mb: 4 }}>
                These details appear on the home and Contact pages, and at the bottom of every page. Leave a box empty to hide it.
            </Typography>

            <Paper
                component="form"
                onSubmit={handleSubmit}
                elevation={0}
                sx={{ p: { xs: 2, sm: 4 }, maxWidth: 700, bgcolor: '#151515', color: 'white', borderRadius: 0, border: '1px solid #333' }}
            >
                {fields.map(({ name, label, maxLength, rows, type, help }) => (
                    <TextField
                        key={name}
                        fullWidth
                        margin="normal"
                        label={label}
                        type={type}
                        multiline={Boolean(rows)}
                        rows={rows}
                        helperText={help}
                        value={formData[name]}
                        disabled={isUpdating}
                        onChange={(e) => {
                            setResult(null);
                            setFormData({ ...formData, [name]: e.target.value });
                        }}
                        slotProps={{ htmlInput: { maxLength } }}
                        sx={{
                            'input, textarea': { color: 'white' },
                            '& label, & .MuiFormHelperText-root': { color: '#aaa' },
                            '& fieldset': { borderColor: '#555' },
                        }}
                    />
                ))}

                {result === 'saved' && (
                    <Alert severity="success" sx={{ mt: 2, borderRadius: 0 }}>Saved. The website now shows these details.</Alert>
                )}
                {result === 'failed' && (
                    <Alert severity="error" sx={{ mt: 2, borderRadius: 0 }}>Not saved. Log out and back in, then try again.</Alert>
                )}

                <Button
                    type="submit"
                    variant="contained"
                    disabled={isUpdating}
                    sx={{ mt: 3, bgcolor: 'var(--color-ember-bright)', borderRadius: 0 }}
                >
                    {isUpdating ? 'SAVING...' : 'SAVE CHANGES'}
                </Button>
            </Paper>
        </Box>
    );
};
