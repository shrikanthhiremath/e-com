import React from 'react';
import { Box, Typography, Link, Stack } from '@mui/material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#a8da",
        color: 'black',
        py: 4,
        mt: 5,
        textAlign: 'center',
        paddingBottom:"0"
      }}
    >
      <Typography variant="h6" gutterBottom>
        Fill Cart
      </Typography>

      
      <Typography variant="body2" color="black">
        © {new Date().getFullYear()} Fill cart. All rights reserved.
      </Typography>
    </Box>
  );
};

export default Footer;
