import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { Link } from 'react-router-dom';

const settings = ['Profile', 'Account', 'Logout'];

function ResponsiveAppBar() {
  const [anchorElUser, setAnchorElUser] = React.useState(null);

  const handleOpenUserMenu = (event) => setAnchorElUser(event.currentTarget);
  const handleCloseUserMenu = () => setAnchorElUser(null);

  return (
    <AppBar position="static" sx={{ background: 'linear-gradient(to right, #283048, #859398)' }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters>

          <Box
            component={Link}
            to="/"
            sx={{
              display: 'flex',
              alignItems: 'center',
              textDecoration: 'none',
              color: 'white',
              mr: 2,
            }}
          >
            <img
              src="https://img.pikbest.com/png-images/20250501/shopping-cart-filled-with-items-an-icon-for-e-commerce-or-retail-sales_11692741.png!bw700"
              alt="Cart"
              style={{
                width: 45,
                height: 45,
                marginRight: 10,
                objectFit: 'contain'
              }}
            />
            <Typography
              variant="h5"
              noWrap
              sx={{
                fontWeight: 700,
                color: 'white',
                textDecoration: 'none',
              }}
            >
              Fill Cart
            </Typography>
          </Box>

          <Box sx={{ flexGrow: 1, display: 'flex' }}>
            <Link to="/Home" style={{ textDecoration: 'none' }}>
              <Button sx={{ my: 2, color: 'white', textTransform: 'none' }}>Home</Button>
            </Link>
            <Link to="/products" style={{ textDecoration: 'none' }}>
              <Button sx={{ my: 2, color: 'white', textTransform: 'none' }}>Products</Button>
            </Link>
            <Link to="/cart" style={{ textDecoration: 'none' }}>
              <Button sx={{ my: 2, color: 'white', textTransform: 'none' }}>Cart</Button>
            </Link>
            <Link to="/wishlist" style={{ textDecoration: 'none' }}>
              <Button sx={{ my: 2, color: 'white', textTransform: 'none' }}>Wishlist</Button>
            </Link>
          </Box>

          <Box sx={{ flexGrow: 0 }}>
            <Tooltip title="Open settings">
              <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                <Avatar alt="User" src="https://www.shutterstock.com/image-illustration/3d-render-online-shopping-site-260nw-2493257833.jpg" />
              </IconButton>
            </Tooltip>
          </Box>

        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default ResponsiveAppBar;
