import React, { useState, useEffect } from 'react';
import {
  Typography,
  Button,
  Paper,
  TextField,
  Stack,
  Box,
  IconButton,
  InputAdornment,
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#1f2235',
      paper: 'rgba(255, 255, 255, 0.1)',
    },
  },
});

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  useEffect(() => {
    const savedEmail = localStorage.getItem('email');
    const savedPassword = localStorage.getItem('password');
    if (savedEmail && savedPassword) {
      setEmail(savedEmail);
      setPassword(savedPassword);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const savedEmail = localStorage.getItem('email');
    const savedPassword = localStorage.getItem('password');

    if (isLogin) {
      if (email === savedEmail && password === savedPassword) {
        navigate('/home');
      } else {
        alert('Incorrect email or password');
      }
    } else {
      localStorage.setItem('email', email);
      localStorage.setItem('password', password);
      alert('Registration successful');
      setIsLogin(true);
    }
  };

  return (
    <ThemeProvider theme={darkTheme}>
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(to right, #2b5876, #4e4376, #1c1c1e)',
        }}
      >
        <Paper
          elevation={10}
          sx={{
            p: 4,
            borderRadius: 4,
            width: 380,
            maxWidth: '90%',
            textAlign: 'center',
            backgroundColor: 'rgba(255, 255, 255, 0.06)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.1)',
            boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.25)',
          }}
        >
          <Typography variant="h5" fontWeight="bold" color="white" mb={1}>
            {isLogin ? 'Sign In' : 'Register'}
          </Typography>
          <Typography variant="body2" color="#cccccc" mb={3}>
            {isLogin ? 'Login to your account' : 'Create a new account'}
          </Typography>
          <form onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <TextField
                label="Email"
                variant="outlined"
                type="email"
                fullWidth
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                InputProps={{ style: { backgroundColor: '#2f2f40' } }}
              />
              <TextField
                label="Password"
                variant="outlined"
                fullWidth
                required
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                InputProps={{
                  style: { backgroundColor: '#2f2f40' },
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
              <Button
                type="submit"
                variant="contained"
                sx={{
                  background: 'linear-gradient(to right, #6a11cb, #2575fc)',
                  fontWeight: 'bold',
                  py: 1.3,
                  borderRadius: 2,
                  '&:hover': {
                    background: 'linear-gradient(to right, #2575fc, #6a11cb)',
                  },
                }}
              >
                {isLogin ? 'Sign In' : 'Register'}
              </Button>
            </Stack>
          </form>
          <Typography
            variant="body2"
            mt={3}
            sx={{ cursor: 'pointer', color: '#aaa' }}
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin
              ? "Don't have an account? Register"
              : 'Already have an account? Sign In'}
          </Typography>
        </Paper>
      </Box>
    </ThemeProvider>
  );
}
