import React, { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Stack,
  TextField,
  Container,
  Chip,
  Modal,
  Paper,
  IconButton,
  Snackbar,
} from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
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

export default function Products() {
  const [products, setProducts] = useState([]);
  const [displayedProducts, setDisplayedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [openModal, setOpenModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '' });

  const navigate = useNavigate(); // ✅ only once

  const handleClick = (id) => {
    navigate(`/product/${id}`);
  };

  useEffect(() => {
    axios
      .get('https://dummyjson.com/products')
      .then((res) => {
        setProducts(res.data.products);
        setDisplayedProducts(res.data.products);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const showSnackbar = (message) => {
    setSnackbar({ open: true, message });
    setTimeout(() => setSnackbar({ open: false, message: '' }), 2000);
  };

  const isInCart = (id) => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    return cart.some((item) => item.id === id);
  };

  const addToCart = (product) => {
    let savedCart = JSON.parse(localStorage.getItem('cart')) || [];
    if (!savedCart.find((item) => item.id === product.id)) {
      savedCart.push({ ...product, quantity: 1 });
      localStorage.setItem('cart', JSON.stringify(savedCart));
      showSnackbar(`${product.title} added to cart!`);
    } else {
      navigate('/cart');
    }
  };

  const addToWishlist = (product) => {
    const saved = localStorage.getItem('wishlist');
    const wishlist = saved ? JSON.parse(saved) : [];

    const alreadyExists = wishlist.find((item) => item.id === product.id);
    if (!alreadyExists) {
      const updated = [...wishlist, product];
      localStorage.setItem('wishlist', JSON.stringify(updated));
      showSnackbar(`${product.title} added to wishlist!`);
    } else {
      showSnackbar(`${product.title} is already in the wishlist.`);
    }
  };

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    if (!term) {
      setDisplayedProducts(products);
      return;
    }
    setDisplayedProducts(products.filter((p) => p.title.toLowerCase().includes(term)));
  };

  const getColor = (value, threshold) => (value >= threshold ? 'success' : 'error');

  const handleOpenModal = (product) => {
    setSelectedProduct(product);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setSelectedProduct(null);
  };

  return (
    <Container maxWidth={false} sx={{ py: 4, px: 2 }}>
      <TextField
        fullWidth
        placeholder="Search products..."
        value={searchTerm}
        onChange={handleSearch}
        sx={{ mb: 4 }}
      />

      {!loading && displayedProducts.length === 0 ? (
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            mt: 10,
            px: 2,
          }}
        >
          <Box
            component="img"
            src="https://img.freepik.com/premium-vector/vector-illustration-about-concept-no-items-found-no-results-found_675567-6665.jpg"
            alt="Product Not Found"
            sx={{ width: 150, mb: 2, opacity: 0.7 }}
          />
          <Typography variant="h6" color="text.secondary">
            Product Not Found
          </Typography>
        </Box>
      ) : (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 3,
            width: '100%',
          }}
        >
          {(loading ? Array.from(new Array(8)) : displayedProducts).map((product, index) => (
            <Card
              key={product?.id || index}
              sx={{
                width: '100%',
                height: 460,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                p: 1,
                borderRadius: 2,
                boxShadow: 3,
              }}
            >
              {loading ? (
                <Box
                  sx={{
                    height: '100%',
                    borderRadius: 2,
                    bgcolor: 'grey.300',
                  }}
                />
              ) : (
                <>
                  {/* Clickable image */}
                  <CardMedia
                    component="img"
                    height="160"
                    image={product.thumbnail}
                    alt={product.title}
                    sx={{ objectFit: 'cover', borderRadius: 1, cursor: 'pointer' }}
                    onClick={() => handleClick(product.id)}
                  />
                  <CardContent
                    sx={{
                      pt: 2,
                      pb: 0,
                      flexGrow: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    {/* Clickable title */}
                    <Typography
                      variant="h6"
                      gutterBottom
                      sx={{
                        height: 48,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                        cursor: 'pointer',
                      }}
                      onClick={() => handleClick(product.id)}
                    >
                      {product.title}
                    </Typography>
                    <Typography variant="body1" color="text.secondary" fontWeight="bold" mb={3}>
                      ₹{product.price}
                    </Typography>
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <Chip
                        icon={<StarIcon />}
                        label={product.rating}
                        color={getColor(product.rating, 3)}
                        variant="filled"
                      />
                      <Chip
                        label={`Stock: ${product.stock}`}
                        color={getColor(product.stock, 10)}
                        variant="filled"
                      />
                    </Box>
                  </CardContent>
                  <Stack direction="row" spacing={1} mt={1}>
                    <Button
                      variant="outlined"
                      fullWidth
                      sx={{ textTransform: 'none' }}
                      onClick={() => addToCart(product)}
                    >
                      {isInCart(product.id) ? 'Go to Cart' : 'Add to Cart'}
                    </Button>
                    <Button
                      variant="outlined"
                      fullWidth
                      sx={{ textTransform: 'none' }}
                      onClick={() => addToWishlist(product)}
                    >
                      Add to Wishlist
                    </Button>
                  </Stack>
                  <Button
                    variant="contained"
                    sx={{ mt: 1, textTransform: 'none' }}
                    fullWidth
                    onClick={() => handleOpenModal(product)}
                  >
                    View
                  </Button>
                </>
              )}
            </Card>
          ))}
        </Box>
      )}

      {/* Product Detail Modal */}
      <Modal open={openModal} onClose={handleCloseModal} aria-labelledby="product-modal-title" aria-describedby="product-modal-description">
        <Paper sx={modalStyle}>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <IconButton onClick={handleCloseModal} size="small">
              <CloseIcon />
            </IconButton>
          </Box>
          {selectedProduct && (
            <>
              <Typography id="product-modal-title" variant="h6" component="h2" gutterBottom>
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
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Stock: {selectedProduct.stock}
              </Typography>
            </>
          )}
        </Paper>
      </Modal>

      <Snackbar
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        open={snackbar.open}
        message={snackbar.message}
      />
    </Container>
  );
}
