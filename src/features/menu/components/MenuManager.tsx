import { useState, useRef } from 'react';
import {
    Alert,
    Box,
    Typography,
    Button,
    Checkbox,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    IconButton,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    MenuItem as MuiMenuItem,
    CircularProgress,
    Switch,
    FormControlLabel
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import { useMenu } from '../hooks/useMenu';
import { menuData } from '../data/menuData';
import type { NewMenuItem, MenuItem } from '../types';

// Same categories as the public menu tabs, so every saved dish has a tab to appear in.
const categories = menuData.categories.map((category) => category.label);

const tags = [
    { name: 'isPopular', label: 'Popular' },
    { name: 'isSpicy', label: 'Spicy' },
    { name: 'isVegetarian', label: 'Vegetarian' },
] as const;

// Returns '' for a category with no public tab, so the admin has to pick a valid one.
const toKnownCategory = (value: string) =>
    categories.find((category) => category.toLowerCase() === value.toLowerCase()) ?? '';

export const MenuManager = () => {
    const { menuItems, isLoading, addMenuItem, updateMenuItem, deleteMenuItem, isAdding, isUpdating, isDeleting } = useMenu();
    const [open, setOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const imageInputRef = useRef<HTMLInputElement>(null);
    const [saveError, setSaveError] = useState<string | null>(null);
    const [itemToDelete, setItemToDelete] = useState<MenuItem | null>(null);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [deleteError, setDeleteError] = useState<string | null>(null);
    const isSaving = isAdding || isUpdating;
    const [formData, setFormData] = useState<NewMenuItem>({
        name: '',
        description: '',
        price: 0,
        category: categories[0],
        imageUrl: '',
        isAvailable: true,
        isPopular: false,
        isSpicy: false,
        isVegetarian: false,
        order: 0
    });

    const handleOpen = (item?: MenuItem) => {
        if (item) {
            setEditingItem(item);
            setFormData({ ...item, category: toKnownCategory(item.category) });
        } else {
            setEditingItem(null);
            setFormData({
                name: '',
                description: '',
                price: 0,
                category: categories[0],
                imageUrl: '',
                isAvailable: true,
                isPopular: false,
                isSpicy: false,
                isVegetarian: false,
                order: menuItems.length
            });
        }
        setImageFile(null);
        setSaveError(null);
        setOpen(true);
    };

    const handleClose = () => setOpen(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaveError(null);
        try {
            if (editingItem) {
                await updateMenuItem({ id: editingItem.id, updates: formData, file: imageFile || undefined });
            } else {
                await addMenuItem({ item: formData, file: imageFile || undefined });
            }
            handleClose();
        } catch (err) {
            console.error('Error saving menu item:', err);
            setSaveError(imageFile
                ? 'The dish was not saved. The photo may have failed to upload, so try again without it.'
                : 'The dish was not saved. Log out and back in, then try again.');
        }
    };

    const handleDeleteRequest = (item: MenuItem) => {
        setItemToDelete(item);
        setDeleteError(null);
        setDeleteDialogOpen(true);
    };

    const handleDeleteConfirm = async () => {
        if (!itemToDelete) return;
        setDeleteError(null);
        try {
            await deleteMenuItem({ id: itemToDelete.id, imageUrl: itemToDelete.imageUrl });
            setDeleteDialogOpen(false);
        } catch (err) {
            console.error('Error deleting menu item:', err);
            setDeleteError('The dish was not deleted. Log out and back in, then try again.');
        }
    };

    if (isLoading) return <CircularProgress />;

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Typography variant="h5" sx={{ fontFamily: 'var(--font-heading)' }}>MENU MANAGER</Typography>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => handleOpen()}
                    sx={{ bgcolor: 'var(--color-ember-bright)', borderRadius: 0 }}
                >
                    Add Dish
                </Button>
            </Box>

            <TableContainer component={Paper} sx={{ bgcolor: '#151515', borderRadius: 0, border: '1px solid #333' }}>
                <Table>
                    <TableHead>
                        <TableRow sx={{ '& th': { color: 'var(--color-ember-bright)', fontWeight: 700 } }}>
                            <TableCell>Image</TableCell>
                            <TableCell>Name</TableCell>
                            <TableCell>Category</TableCell>
                            <TableCell>Price</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell align="right">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {menuItems.map((item) => (
                            <TableRow key={item.id} sx={{ '& td': { color: 'white', borderColor: '#333' } }}>
                                <TableCell>
                                    {item.imageUrl ? (
                                        <img src={item.imageUrl} alt={item.name} style={{ width: 50, height: 50, objectFit: 'cover' }} />
                                    ) : (
                                        <Box sx={{ width: 50, height: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#252525', color: 'var(--color-ember-bright)' }}>
                                            <RestaurantMenuIcon titleAccess="No photo" />
                                        </Box>
                                    )}
                                </TableCell>
                                <TableCell>{item.name}</TableCell>
                                <TableCell>{item.category}</TableCell>
                                <TableCell>₱{item.price}</TableCell>
                                <TableCell>{item.isAvailable ? 'Available' : 'Sold Out'}</TableCell>
                                <TableCell align="right">
                                    <IconButton aria-label={`Edit ${item.name}`} onClick={() => handleOpen(item)} sx={{ color: 'var(--color-smoke-light)' }}>
                                        <EditIcon />
                                    </IconButton>
                                    <IconButton aria-label={`Delete ${item.name}`} onClick={() => handleDeleteRequest(item)} sx={{ color: '#ff5252' }}>
                                        <DeleteIcon />
                                    </IconButton>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth PaperProps={{ sx: { bgcolor: '#1a1a1a', color: 'white', borderRadius: 0, border: '2px solid var(--color-ember-bright)' } }}>
                <DialogTitle sx={{ fontFamily: 'var(--font-heading)' }}>
                    {editingItem ? 'EDIT DISH' : 'ADD NEW DISH'}
                </DialogTitle>
                <form onSubmit={handleSubmit}>
                    <DialogContent>
                        {saveError && <Alert severity="error" sx={{ borderRadius: 0 }}>{saveError}</Alert>}
                        <TextField
                            fullWidth
                            label="Dish Name"
                            variant="outlined"
                            margin="normal"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            sx={{ input: { color: 'white' }, '& label': { color: '#888' } }}
                        />
                        <TextField
                            fullWidth
                            label="Description"
                            variant="outlined"
                            margin="normal"
                            multiline
                            rows={3}
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            sx={{ textarea: { color: 'white' }, '& label': { color: '#888' } }}
                        />
                        <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
                            <TextField
                                select
                                required
                                label="Category"
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                sx={{ flex: 1, '& .MuiSelect-select': { color: 'white' }, '& label': { color: '#888' } }}
                            >
                                {categories.map((cat) => (
                                    <MuiMenuItem key={cat} value={cat}>{cat}</MuiMenuItem>
                                ))}
                            </TextField>
                            <TextField
                                type="number"
                                label="Price (₱)"
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                                sx={{ flex: 1, input: { color: 'white' }, '& label': { color: '#888' } }}
                            />
                        </Box>

                        <Box sx={{ mt: 3 }}>
                            <Typography variant="body2" sx={{ mb: 1, color: '#888' }}>Dish Image</Typography>
                            <input
                                ref={imageInputRef}
                                type="file"
                                accept="image/*"
                                onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                                style={{ color: 'white' }}
                            />
                            {imageFile && (
                                <Button
                                    size="small"
                                    onClick={() => {
                                        setImageFile(null);
                                        if (imageInputRef.current) imageInputRef.current.value = '';
                                    }}
                                    sx={{ color: 'white' }}
                                >
                                    Remove photo
                                </Button>
                            )}
                        </Box>

                        <FormControlLabel
                            control={
                                <Switch
                                    checked={formData.isAvailable}
                                    onChange={(e) => setFormData({ ...formData, isAvailable: e.target.checked })}
                                />
                            }
                            label="Is Available?"
                            sx={{ mt: 2 }}
                        />

                        <Box sx={{ mt: 1 }}>
                            {tags.map(({ name, label }) => (
                                <FormControlLabel
                                    key={name}
                                    control={
                                        <Checkbox
                                            checked={Boolean(formData[name])}
                                            onChange={(e) => setFormData({ ...formData, [name]: e.target.checked })}
                                            sx={{ color: '#888', '&.Mui-checked': { color: 'var(--color-ember-bright)' } }}
                                        />
                                    }
                                    label={label}
                                />
                            ))}
                        </Box>
                    </DialogContent>
                    <DialogActions sx={{ p: 3 }}>
                        <Button onClick={handleClose} sx={{ color: '#888' }}>Cancel</Button>
                        <Button type="submit" variant="contained" disabled={isSaving} sx={{ bgcolor: 'var(--color-ember-bright)', borderRadius: 0 }}>
                            {isSaving ? 'SAVING...' : 'SAVE CHANGES'}
                        </Button>
                    </DialogActions>
                </form>
            </Dialog>

            <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)} maxWidth="xs" fullWidth PaperProps={{ sx: { bgcolor: '#1a1a1a', color: 'white', borderRadius: 0, border: '2px solid #ff5252' } }}>
                <DialogTitle>DELETE DISH?</DialogTitle>
                <DialogContent>
                    {deleteError && <Alert severity="error" sx={{ mb: 2, borderRadius: 0 }}>{deleteError}</Alert>}
                    <Typography>
                        “{itemToDelete?.name}” will be removed from the menu for good. This can't be undone.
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
