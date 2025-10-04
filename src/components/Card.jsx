import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

import laptop1 from './img1.jpeg'
import laptop2 from './img2.jpeg';
import laptop3 from './img3.jpeg';
import laptop4 from './img4.jpeg';

function MediaCard({ image, title, description, price }) {
  return (
    <Card
      sx={{
        maxWidth: 345,
        transition: 'transform 0.3s, box-shadow 0.3s',
        '&:hover': {
          transform: 'scale(1.03)',
          boxShadow: 6,
        },
      }}
    >
      <CardMedia
        component="img"
        height="180"
        image={image}
        alt={title}
      />
      <CardContent>
        <Typography gutterBottom variant="h6" component="div">
          {title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
          {description}
        </Typography>
        <Typography variant="h6" color="primary" sx={{ mb: 2 }}>
          ₹{price}
        </Typography>
        <Button variant="contained" color="primary" fullWidth>
          Buy Now
        </Button>
      </CardContent>
    </Card>
  );
}

export default function CardRow() {
  const cardsData = [
    {
      image: laptop1,
      title: 'Dell XPS 13',
      description: '13-inch Ultrabook with Intel i7, 16GB RAM, 512GB SSD.',
      price: '1,09,999',
    },
    {
      image: laptop2,
      title: 'MacBook Pro M2',
      description: 'Apple M2 chip, Retina display, and all-day battery life.',
      price: '1,29,999',
    },
    {
      image: laptop3,
      title: 'HP Spectre x360',
      description: '2-in-1 laptop with a touchscreen and premium design.',
      price: '1,05,000',
    },
    {
      image: laptop4,
      title: 'Lenovo ThinkPad X1',
      description: 'Business laptop with high durability and performance.',
      price: '99,500',
    },
    {
      image: laptop3,
      title: 'HP Spectre x360',
      description: '2-in-1 laptop with a touchscreen and premium design.',
      price: '1,05,000',
    },
    {
      image: laptop4,
      title: 'Lenovo ThinkPad X1',
      description: 'Business laptop with high durability and performance.',
      price: '99,500',
    },
    {
      image: laptop1,
      title: 'Dell XPS 13',
      description: '13-inch Ultrabook with Intel i7, 16GB RAM, 512GB SSD.',
      price: '1,09,999',
    },
    {
      image: laptop2,
      title: 'MacBook Pro M2',
      description: 'Apple M2 chip, Retina display, and all-day battery life.',
      price: '1,29,999',
    },
  ];

  return (
    <Box
      sx={{
        display: 'flex',
        gap: 3,
        flexWrap: 'wrap',
        justifyContent: 'center',
        padding: 3,
      }}
    >
      {cardsData.map((card, index) => (
        <MediaCard
          key={index}
          image={card.image}
          title={card.title}
          description={card.description}
          price={card.price}
        />
      ))}
    </Box>
  );
}
