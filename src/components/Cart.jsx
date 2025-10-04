import React, { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Button,
  Box,
  IconButton,
  Stack,
  Divider,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useNavigate } from 'react-router-dom';


export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();


  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) setCartItems(JSON.parse(savedCart));
  }, []);

  const updateLocalStorage = (items) => {
    localStorage.setItem('cart', JSON.stringify(items));
  };

  const removeFromCart = (id) => {
    const updated = cartItems.filter((item) => item.id !== id);
    setCartItems(updated);
    updateLocalStorage(updated);
  };

  const changeQuantity = (id, delta) => {
    const updated = cartItems.map((item) => {
      if (item.id === id) {
        const newQty = (item.quantity || 1) + delta;
        return { ...item, quantity: newQty > 0 ? newQty : 1 };
      }
      return item;
    });
    setCartItems(updated);
    updateLocalStorage(updated);
  };

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * (item.quantity || 1),
    0
  );

  if (cartItems.length === 0)
    return (
      <Container
        sx={{
          py: 6,
          display: 'flex',
          alignItems: 'center',
          flexDirection: 'column',
          justifyContent: 'center',
          height: '70vh',
          background: '#f9f9f9',
          borderRadius: 2,
        }}
      >
        <ShoppingCartIcon sx={{ fontSize: 80, color: '#ccc' }} />
        <Typography variant="h5" mt={2} textAlign="center" fontWeight="bold">
          Your cart is empty
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Looks like you haven't added anything yet.
        </Typography>
      </Container>
    );

  return (
    <Container sx={{ py: 6, background: '#f5f5fa', borderRadius: 3 }}>
      <Typography variant="h4" mb={4} fontWeight="bold" textAlign="center">
        🛒 Your Cart
      </Typography>
      <Stack spacing={3}>
        {cartItems.map((item) => (
          <Card
            key={item.id}
            sx={{
              display: 'flex',
              alignItems: 'center',
              p: 2,
              borderRadius: 2,
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            }}
          >
            <CardMedia
              component="img"
              image={item.thumbnail}
              alt={item.title}
              sx={{
                width: 120,
                height: 120,
                borderRadius: 2,
                objectFit: 'cover',
                mr: 2,
              }}
            />
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography variant="h6">{item.title}</Typography>
              <Typography variant="subtitle1" color="text.secondary">
                ₹{item.price} x {item.quantity || 1} = ₹
                {(item.price * (item.quantity || 1)).toFixed(2)}
              </Typography>

              <Stack direction="row" spacing={1} alignItems="center" mt={2}>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => changeQuantity(item.id, -1)}
                >
                  -
                </Button>
                <Typography>{item.quantity || 1}</Typography>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => changeQuantity(item.id, 1)}
                >
                  +
                </Button>
              </Stack>
            </CardContent>
            <Box>
              <IconButton onClick={() => removeFromCart(item.id)} color="error">
                <DeleteIcon />
              </IconButton>
            </Box>
          </Card>
        ))}
      </Stack>

      <Divider sx={{ my: 4 }} />

      <Box
        sx={{
          background: '#fff',
          p: 3,
          borderRadius: 2,
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          textAlign: 'right',
        }}
      >
        <Typography variant="h5" fontWeight="bold" mb={1}>
          Total: ₹{totalPrice.toFixed(2)}
        </Typography>
        <Box textAlign="right" mt={2}>
  <Button variant="contained" color="primary" size="large" onClick={() => navigate('/checkout')}>
    Proceed to Checkout
  </Button>
</Box>

      </Box>
    </Container>
  );
}
