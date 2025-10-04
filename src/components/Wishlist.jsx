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
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

export default function Wishlist() {
  const [wishlistItems, setWishlistItems] = useState([]);

  useEffect(() => {
    const savedWishlist = localStorage.getItem('wishlist');
    if (savedWishlist) setWishlistItems(JSON.parse(savedWishlist));
  }, []);

  const updateLocalStorage = (items) => {
    localStorage.setItem('wishlist', JSON.stringify(items));
  };

  const removeFromWishlist = (id) => {
    const updated = wishlistItems.filter((item) => item.id !== id);
    setWishlistItems(updated);
    updateLocalStorage(updated);
  };

  if (wishlistItems.length === 0)
    return (
      <Container sx={{ py: 6 }}>
        <Typography variant="h5" textAlign="center">
          Your wishlist is empty
        </Typography>
      </Container>
    );

  return (
    <Container sx={{ py: 6 }}>
      <Typography variant="h4" mb={4} fontWeight="bold" textAlign="center">
        Your Wishlist
      </Typography>
      <Stack spacing={3}>
        {wishlistItems.map((item) => (
          <Card
            key={item.id}
            sx={{ display: 'flex', alignItems: 'center', p: 2, borderRadius: 2 }}
          >
            <CardMedia
              component="img"
              image={item.thumbnail}
              alt={item.title}
              sx={{ width: 120, height: 120, borderRadius: 1, objectFit: 'cover' }}
            />
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography variant="h6" noWrap>
                {item.title}
              </Typography>
              <Typography variant="subtitle1" color="text.secondary">
                Price: ₹{item.price}
              </Typography>
            </CardContent>
            <Box>
              <IconButton onClick={() => removeFromWishlist(item.id)} color="error">
                <DeleteIcon />
              </IconButton>
            </Box>
          </Card>
        ))}
      </Stack>
    </Container>
  );
}
