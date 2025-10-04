import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Button,
  Skeleton,
  Card,
  CardMedia,
  CardContent,
  Stack,
} from '@mui/material';
// import axios from 'axios';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);
  // useEffect(()=>{
  //   axios.get("https://dummyjson.com/products/"+id)
  //   .then((res)=>{
  //     console.log(res);
  //   })
  //   .catch((err)=>{
  //     console.log(err);
  //   });
  // },[]);


  const handleBuyNow = () => {
    let savedCart = JSON.parse(localStorage.getItem('cart')) || [];
    if (!savedCart.find((item) => item.id === product.id)) {
      savedCart.push({ ...product, quantity: 1 });
      localStorage.setItem('cart', JSON.stringify(savedCart));
    }
    navigate('/cart');
  };

  return (
    <Container sx={{ py: 5 }}>
      {loading ? (
        <Card sx={{ maxWidth: 900, mx: 'auto', p: 2 }}>
          <Skeleton variant="rectangular" height={300} />
          <Skeleton variant="text" height={40} sx={{ mt: 2 }} />
          <Skeleton variant="text" width="60%" />
          <Skeleton variant="text" width="40%" />
        </Card>
      ) : (
        <Card sx={{ maxWidth: 900, mx: 'auto', p: 3, boxShadow: 4 }}>
          <Box sx={{ display: 'flex', gap: 4, flexDirection: { xs: 'column', md: 'row' } }}>
            <CardMedia
              component="img"
              sx={{ width: { xs: '100%', md: 300 }, borderRadius: 2 }}
              image={product.thumbnail}
              alt={product.title}
            />
            <CardContent sx={{ flex: 1 }}>
              <Typography variant="h4" fontWeight="bold" gutterBottom>
                {product.title}
              </Typography>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                {product.category}
              </Typography>
              <Typography variant="body1" sx={{ mt: 2 }}>
                {product.description}
              </Typography>
              <Typography variant="h5" color="primary" sx={{ mt: 2 }} fontWeight="bold">
                ₹{product.price}
              </Typography>
              <Stack direction="row" spacing={2} sx={{ mt: 4 }}>
                <Button variant="contained" color="primary" onClick={handleBuyNow}>
                  Buy Now
                </Button>
                <Button
                  variant="outlined"
                  color="secondary"
                  onClick={() => alert('Added to Wishlist!')}
                >
                  Add to Wishlist
                </Button>
              </Stack>
            </CardContent>
          </Box>
        </Card>
      )}
    </Container>
  );
}
