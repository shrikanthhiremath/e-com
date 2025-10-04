import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Button,
  CircularProgress,
  Modal,
  Paper,
  IconButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 350,
  bgcolor: 'background.paper',
  boxShadow: 24,
  borderRadius: 2,
  p: 3,
  outline: 'none',
};

const TrendingProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get('https://dummyjson.com/products?limit=10')
      .then((res) => {
        setProducts(res.data.products);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleOpenModal = (product) => {
    setSelectedProduct(product);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setSelectedProduct(null);
  };

  const isInCart = (productId) => {
    return cart.some((item) => item.id === productId);
  };

  const handleAddToCart = (product) => {
    if (!isInCart(product.id)) {
      setCart((prev) => [...prev, product]);
    }
  };

  if (loading) {
    return (
      <Box sx={{ textAlign: 'center', py: 5 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ px: 2, py: 4 }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        🔥 Trending Products
      </Typography>
      <Box
        sx={{
          display: 'flex',
          overflowX: 'auto',
          gap: 2,
          py: 2,
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': {
            display: 'none',
          },
        }}
      >
        {products.map((product) => {
          const inCart = isInCart(product.id);
          return (
            <Card
              key={product.id}
              sx={{
                minWidth: 200,
                maxWidth: 220,
                flex: '0 0 auto',
                boxShadow: 3,
                borderRadius: 2,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <CardMedia
                component="img"
                height="140"
                image={product.thumbnail}
                alt={product.title}
                sx={{ objectFit: 'cover', borderRadius: '8px 8px 0 0' }}
              />
              <CardContent>
                <Typography variant="subtitle1" noWrap sx={{ fontWeight: 600 }}>
                  {product.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 'bold', mt: 0.5 }}>
                  ₹{product.price}
                </Typography>
                <Button
                  variant="outlined"
                  size="small"
                  fullWidth
                  sx={{ mt: 1, textTransform: 'none' }}
                  onClick={() => handleOpenModal(product)}
                >
                  View
                </Button>
                {inCart ? (
                  <Button
                    variant="contained"
                    size="small"
                    fullWidth
                    sx={{ mt: 1, textTransform: 'none' }}
                    onClick={() => navigate('/cart')}
                  >
                    Go to Cart
                  </Button>
                ) : (
                  <Button
                    variant="contained"
                    size="small"
                    fullWidth
                    sx={{ mt: 1, textTransform: 'none' }}
                    onClick={() => handleAddToCart(product)}
                  >
                    Add to Cart
                  </Button>
                )}
              </CardContent>
            </Card>
          );
        })}
      </Box>

      <Modal open={openModal} onClose={handleCloseModal}>
        <Paper sx={modalStyle}>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <IconButton onClick={handleCloseModal} size="small">
              <CloseIcon />
            </IconButton>
          </Box>
          {selectedProduct && (
            <>
              <Typography variant="h6" gutterBottom>
                {selectedProduct.title}
              </Typography>
              <Box
                component="img"
                src={selectedProduct.thumbnail}
                alt={selectedProduct.title}
                sx={{ width: '100%', borderRadius: 1, mb: 2 }}
              />
              <Typography variant="body1" gutterBottom>
                {selectedProduct.description}
              </Typography>
              <Typography variant="subtitle1" fontWeight="bold">
                Price: ₹{selectedProduct.price}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Rating: {selectedProduct.rating} ⭐
              </Typography>
            </>
          )}
        </Paper>
      </Modal>
    </Box>
  );
};

export default TrendingProducts;
