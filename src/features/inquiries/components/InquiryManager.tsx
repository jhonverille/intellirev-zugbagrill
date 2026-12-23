import { useState } from 'react';
import {
    Alert,
    Box,
    Button,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    IconButton,
    Link,
    MenuItem,
    Paper,
    Stack,
    TextField,
    ToggleButton,
    ToggleButtonGroup,
    Typography
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import RefreshIcon from '@mui/icons-material/Refresh';
import ReplyIcon from '@mui/icons-material/Reply';
import { useInquiries } from '../hooks/useInquiries';
import type { Inquiry } from '../types';

type Status = Inquiry['status'];
type Filter = Status | 'all';

const statuses: { value: Status; label: string }[] = [
    { value: 'new', label: 'New' },
    { value: 'contacted', label: 'Contacted' },
    { value: 'closed', label: 'Closed' },
];

const filters: { value: Filter; label: string }[] = [{ value: 'all', label: 'All' }, ...statuses];

// createdAt is sent by the visitor's browser, so it may not be a usable date.
const formatDate = (createdAt: number) => {
    const date = new Date(createdAt);
    return Number.isNaN(date.getTime())
        ? 'Unknown date'
        : date.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
};

// The address is typed by a visitor. Encoding it stops extra mail fields being added to the link.
const replyLink = (email: string) =>
    `mailto:${encodeURIComponent(email).replace('%40', '@')}?subject=${encodeURIComponent('Your message to Zugba Grill')}`;

export const InquiryManager = () => {
    const {
        inquiries,
        isLoading,
        isError,
        isFetching,
        refetch,
        updateInquiryStatus,
        deleteInquiry,
        isUpdatingStatus,
        isDeleting,
    } = useInquiries();
    const [filter, setFilter] = useState<Filter>('all');
    const [statusError, setStatusError] = useState<string | null>(null);
    const [inquiryToDelete, setInquiryToDelete] = useState<Inquiry | null>(null);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [deleteError, setDeleteError] = useState<string | null>(null);

    const countFor = (value: Filter) =>
        value === 'all' ? inquiries.length : inquiries.filter((inquiry) => inquiry.status === value).length;

    const visibleInquiries = filter === 'all'
        ? inquiries
        : inquiries.filter((inquiry) => inquiry.status === filter);

    const handleStatusChange = async (inquiry: Inquiry, status: Status) => {
        setStatusError(null);
        try {
            await updateInquiryStatus({ id: inquiry.id, status });
        } catch (err) {
            console.error('Error updating inquiry status:', err);
            setStatusError(`The status for ${inquiry.fullName} was not changed. Log out and back in, then try again.`);
        }
    };

    const handleDeleteRequest = (inquiry: Inquiry) => {
        setInquiryToDelete(inquiry);
        setDeleteError(null);
        setDeleteDialogOpen(true);
    };

    const handleDeleteConfirm = async () => {
        if (!inquiryToDelete) return;
        setDeleteError(null);
        try {
            await deleteInquiry(inquiryToDelete.id);
            setDeleteDialogOpen(false);
        } catch (err) {
            console.error('Error deleting inquiry:', err);
            setDeleteError('The message was not deleted. Log out and back in, then try again.');
        }
    };

    if (isLoading) return <CircularProgress />;

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Typography variant="h5" component="h1" sx={{ fontFamily: 'var(--font-heading)' }}>INQUIRIES</Typography>
                <Button
                    variant="outlined"
                    startIcon={<RefreshIcon />}
                    onClick={() => refetch()}
                    disabled={isFetching}
                    sx={{
                        color: 'white',
                        borderColor: 'var(--color-ember-bright)',
                        borderRadius: 0,
                        '&.Mui-disabled': { color: '#888', borderColor: '#333' },
                    }}
                >
                    {isFetching ? 'Refreshing...' : 'Refresh'}
                </Button>
            </Box>

            {isError && (
                <Alert severity="error" sx={{ mb: 3, borderRadius: 0 }}>
                    Messages could not be loaded. Check your connection, or log out and back in with an admin account.
                </Alert>
            )}
            {statusError && (
                <Alert severity="error" onClose={() => setStatusError(null)} sx={{ mb: 3, borderRadius: 0 }}>
                    {statusError}
                </Alert>
            )}

            <ToggleButtonGroup
                exclusive
                value={filter}
                onChange={(_, value: Filter | null) => { if (value) setFilter(value); }}
                aria-label="Filter messages by status"
                sx={{
                    mb: 3,
                    flexWrap: 'wrap',
                    '& .MuiToggleButton-root': {
                        color: '#aaa',
                        borderColor: '#333',
                        borderRadius: 0,
                        '&.Mui-selected, &.Mui-selected:hover': {
                            color: 'white',
                            bgcolor: 'rgba(255, 69, 0, 0.25)',
                        },
                    },
                }}
            >
                {filters.map(({ value, label }) => (
                    <ToggleButton key={value} value={value}>{label} ({countFor(value)})</ToggleButton>
                ))}
            </ToggleButtonGroup>

            {visibleInquiries.length === 0 && !isError && (
                <Typography sx={{ color: '#aaa', py: 6, textAlign: 'center' }}>
                    {inquiries.length === 0
                        ? 'No messages yet. Messages from the contact form will appear here.'
                        : 'No messages with this status.'}
                </Typography>
            )}

            <Stack spacing={2}>
                {visibleInquiries.map((inquiry) => (
                    <Paper
                        key={inquiry.id}
                        component="article"
                        elevation={0}
                        sx={{
                            p: 3,
                            bgcolor: '#151515',
                            color: 'white',
                            borderRadius: 0,
                            border: '1px solid #333',
                            borderLeft: `4px solid ${inquiry.status === 'new' ? 'var(--color-ember-bright)' : '#333'}`,
                        }}
                    >
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 1, mb: 2 }}>
                            <Box sx={{ minWidth: 0 }}>
                                <Typography variant="h6" component="h2" sx={{ overflowWrap: 'anywhere', textTransform: 'none' }}>
                                    {inquiry.fullName}
                                </Typography>
                                <Link href={replyLink(inquiry.email)} sx={{ color: '#ff8a50', overflowWrap: 'anywhere' }}>
                                    {inquiry.email}
                                </Link>
                            </Box>
                            <Typography variant="body2" sx={{ color: '#aaa' }}>
                                {formatDate(inquiry.createdAt)}
                            </Typography>
                        </Box>

                        <Typography sx={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', mb: 3 }}>
                            {inquiry.message}
                        </Typography>

                        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2 }}>
                            <TextField
                                select
                                size="small"
                                label="Status"
                                value={inquiry.status}
                                disabled={isUpdatingStatus}
                                onChange={(e) => handleStatusChange(inquiry, e.target.value as Status)}
                                sx={{
                                    minWidth: 150,
                                    '& .MuiSelect-select': { color: 'white' },
                                    '& label': { color: '#aaa' },
                                    '& fieldset': { borderColor: '#555' },
                                    '& .MuiSelect-icon': { color: '#aaa' },
                                }}
                            >
                                {statuses.map(({ value, label }) => (
                                    <MenuItem key={value} value={value}>{label}</MenuItem>
                                ))}
                            </TextField>
                            <Button
                                href={replyLink(inquiry.email)}
                                startIcon={<ReplyIcon />}
                                sx={{ color: 'white', borderRadius: 0 }}
                            >
                                Reply by email
                            </Button>
                            <IconButton
                                aria-label={`Delete message from ${inquiry.fullName}`}
                                onClick={() => handleDeleteRequest(inquiry)}
                                sx={{ color: '#ff5252', ml: 'auto' }}
                            >
                                <DeleteIcon />
                            </IconButton>
                        </Box>
                    </Paper>
                ))}
            </Stack>

            <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)} maxWidth="xs" fullWidth PaperProps={{ sx: { bgcolor: '#1a1a1a', color: 'white', borderRadius: 0, border: '2px solid #ff5252' } }}>
                <DialogTitle>DELETE MESSAGE?</DialogTitle>
                <DialogContent>
                    {deleteError && <Alert severity="error" sx={{ mb: 2, borderRadius: 0 }}>{deleteError}</Alert>}
                    <Typography sx={{ overflowWrap: 'anywhere' }}>
                        The message from “{inquiryToDelete?.fullName}” will be deleted for good. This can't be undone.
                    </Typography>
                </DialogContent>
                <DialogActions sx={{ p: 3 }}>
                    <Button autoFocus onClick={() => setDeleteDialogOpen(false)} sx={{ color: 'white' }}>Cancel</Button>
                    <Button onClick={handleDeleteConfirm} disabled={isDeleting} variant="contained" color="error" sx={{ borderRadius: 0 }}>
                        {isDeleting ? 'DELETING...' : 'DELETE'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};
