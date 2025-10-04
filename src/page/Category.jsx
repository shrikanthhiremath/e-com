import React, { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Container,
  Skeleton,
  TextField,
  Grid,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [displayedProducts, setDisplayedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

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

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    if (!term) {
      setDisplayedProducts(products);
    } else {
      setDisplayedProducts(
        products.filter((p) => p.title.toLowerCase().includes(term))
      );
    }
  };

  return (
    <Container sx={{ py: 4 }}>
      <TextField
        fullWidth
        label="Search Products"
        variant="outlined"
        value={searchTerm}
        onChange={handleSearch}
        sx={{ mb: 3 }}
      />

      {!loading && displayedProducts.length === 0 ? (
        <Box
          sx={{
            textAlign: 'center',
            mt: 8,
            mb: 8,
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
        <Grid container spacing={3}>
          {(loading ? Array.from(new Array(12)) : displayedProducts).map(
            (product, index) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={product?.id || index}>
                <Card
                  onClick={() =>
                    !loading && navigate(`/product/${product.id}`)
                  }
                  sx={{
                    height: 100,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: loading ? 'default' : 'pointer',
                    boxShadow: 3,
                    borderRadius: 2,
                    transition: 'transform 0.2s ease',
                    '&:hover': {
                      transform: loading ? 'none' : 'scale(1.03)',
                      backgroundColor: loading ? 'inherit' : '#f5f5f5',
                    },
                  }}
                >
                  {loading ? (
                    <Box width="80%">
                      <Skeleton variant="text" height={30} />
                    </Box>
                  ) : (
                    <CardContent sx={{ textAlign: 'center' }}>
                      <Typography
                        variant="h6"
                        fontWeight="bold"
                        sx={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
                      >
                        {product.title}
                      </Typography>
                    </CardContent>
                  )}
                </Card>
              </Grid>
            )
          )}
        </Grid>
      )}
    </Container>
  );
}
