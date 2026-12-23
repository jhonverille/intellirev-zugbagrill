import { useState } from 'react';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Alert,
  CircularProgress
} from '@mui/material';
import { motion } from 'framer-motion';

export const Route = createFileRoute('/admin/login')({
  component: AdminLogin,
});

function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate({ to: '/admin' });
    } catch (err: any) {
      setError('Invalid credentials or unauthorized access.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="xs">
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Paper
            elevation={0}
            sx={{
              p: 4,
              bgcolor: 'rgba(15, 15, 15, 0.95)',
              backdropFilter: 'blur(10px)',
              border: '2px solid var(--color-ember-bright)',
              borderRadius: 0,
              boxShadow: '20px 20px 0px rgba(255, 69, 0, 0.1)',
            }}
          >
            <Typography
              variant="h4"
              sx={{
                fontFamily: 'var(--font-heading)',
                color: 'var(--color-ember-bright)',
                mb: 3,
                textAlign: 'center',
                letterSpacing: '2px',
              }}
            >
              ADMIN ACCESS
            </Typography>

            {error && (
              <Alert severity="error" sx={{ mb: 3, bgcolor: 'rgba(211, 47, 47, 0.1)', color: '#ff5252', border: '1px solid #d32f2f', borderRadius: 0 }}>
                {error}
              </Alert>
            )}

            <form onSubmit={handleLogin}>
              <TextField
                fullWidth
                label="Email"
                variant="outlined"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                sx={{
                  mb: 2,
                  '& .MuiOutlinedInput-root': {
                    color: 'white',
                    '& fieldset': { borderColor: 'rgba(255,255,255,0.2)' },
                    '&:hover fieldset': { borderColor: 'var(--color-ember-bright)' },
                    '&.Mui-focused fieldset': { borderColor: 'var(--color-ember-bright)' },
                    borderRadius: 0,
                  },
                  '& .MuiInputLabel-root': { color: 'rgba(255,255,255,0.5)' },
                  '& .MuiInputLabel-root.Mui-focused': { color: 'var(--color-ember-bright)' },
                }}
              />
              <TextField
                fullWidth
                label="Password"
                type="password"
                variant="outlined"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                sx={{
                  mb: 3,
                  '& .MuiOutlinedInput-root': {
                    color: 'white',
                    '& fieldset': { borderColor: 'rgba(255,255,255,0.2)' },
                    '&:hover fieldset': { borderColor: 'var(--color-ember-bright)' },
                    '&.Mui-focused fieldset': { borderColor: 'var(--color-ember-bright)' },
                    borderRadius: 0,
                  },
                  '& .MuiInputLabel-root': { color: 'rgba(255,255,255,0.5)' },
                  '& .MuiInputLabel-root.Mui-focused': { color: 'var(--color-ember-bright)' },
                }}
              />
              <Button
                fullWidth
                type="submit"
                variant="contained"
                disabled={loading}
                sx={{
                  py: 1.5,
                  bgcolor: 'var(--color-ember-bright)',
                  '&:hover': { bgcolor: '#e63e00' },
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.2rem',
                  borderRadius: 0,
                }}
              >
                {loading ? <CircularProgress size={24} color="inherit" /> : 'ENTER'}
              </Button>
            </form>
          </Paper>
        </motion.div>
      </Box>
    </Container>
  );
}
