import React, { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Divider,
  Box,
  Button,
  TextField,
  Grid,
} from '@mui/material';

export default function Checkout() {
  const [totalPrice, setTotalPrice] = useState(0);
  const [address, setAddress] = useState({
    line: '',
    city: '',
    state: '',
    zip: '',
    country: '',
  });

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      const cartItems = JSON.parse(savedCart);
      const total = cartItems.reduce(
        (acc, item) => acc + item.price * (item.quantity || 1),
        0
      );
      setTotalPrice(total);
    }
  }, []);

  const handleChange = (field, value) => {
    setAddress({ ...address, [field]: value });
  };

  const handlePlaceOrder = () => {
    if (
      !address.line ||
      !address.city ||
      !address.state ||
      !address.zip ||
      !address.country
    ) {
      alert('Please fill in all address fields.');
      return;
    }
    alert('Order placed successfully!');
    localStorage.removeItem('cart');
    window.location.href = '/'; // Redirect to home
  };

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h4" fontWeight="bold" textAlign="center" mb={3}>
            Checkout
          </Typography>

          <Divider sx={{ mb: 3 }} />

          <Typography variant="h6" gutterBottom>
            Shipping Address
          </Typography>

          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                label="Home"
                fullWidth
                value={address.line}
                onChange={(e) => handleChange('line', e.target.value)}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="City"
                fullWidth
                value={address.city}
                onChange={(e) => handleChange('city', e.target.value)}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="State"
                fullWidth
                value={address.state}
                onChange={(e) => handleChange('state', e.target.value)}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Zip Code"
                fullWidth
                value={address.zip}
                onChange={(e) => handleChange('zip', e.target.value)}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Country"
                fullWidth
                value={address.country}
                onChange={(e) => handleChange('country', e.target.value)}
              />
            </Grid>
          </Grid>

          <Divider sx={{ my: 4 }} />

          <Typography variant="h6" gutterBottom>
            Order Summary
          </Typography>
          <Typography variant="body1" fontWeight="bold">
            Total Amount: ₹{totalPrice.toFixed(2)}
          </Typography>

          <Box textAlign="center" mt={4}>
            <Button variant="contained" color="success" size="large" onClick={handlePlaceOrder}>
              Place Order
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}
