import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

export default function ProductInfo() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState('');
  const [similarProducts, setSimilarProducts] = useState([]);

  useEffect(() => {
    axios.get(`https://dummyjson.com/products/${id}`).then((res) => {
      setProduct(res.data);
      setSelectedImage(res.data.thumbnail);
      fetchSimilarProducts(res.data.category);
    });
  }, [id]);

  const fetchSimilarProducts = async (category) => {
    const res = await axios.get(`https://dummyjson.com/products/category/${category}`);
    const filtered = res.data.products.filter((item) => item.id !== Number(id));
    setSimilarProducts(filtered.slice(0, 4));
  };

  if (!product) return <p>Loading...</p>;

  return (
    <div style={{ display: 'flex', padding: '20px', gap: '20px' }}>
      {/* Left Image Thumbnails */}
      <div style={{ width: '10%', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {[product.thumbnail, ...product.images].map((img, i) => (
          <img
            key={i}
            src={img}
            alt="thumb"
            onClick={() => setSelectedImage(img)}
            style={{ width: '100%', cursor: 'pointer', border: selectedImage === img ? '2px solid orange' : '1px solid #ccc' }}
          />
        ))}
      </div>

      {/* Center: Main Image & Description */}
      <div style={{ width: '50%' }}>
        <img
          src={selectedImage}
          alt="selected"
          style={{ width: '100%', objectFit: 'cover', borderRadius: '8px', marginBottom: '20px' }}
        />
        <h2>{product.title}</h2>
        <p><strong>₹{product.price}</strong></p>
        <p>{product.description}</p>
        <p><strong>Rating:</strong> {product.rating} ⭐</p>
        <p><strong>Stock:</strong> {product.stock}</p>
        <p><strong>Brand:</strong> {product.brand}</p>
      </div>

      {/* Right: Specifications */}
      <div style={{ width: '30%', borderLeft: '1px solid #ddd', paddingLeft: '20px' }}>
        <h3>Specifications</h3>
        <p><strong>Category:</strong> {product.category}</p>
        <p><strong>Brand:</strong> {product.brand}</p>
        <p><strong>Discount:</strong> {product.discountPercentage}%</p>
      </div>

      {/* Below: Similar Products */}
      <div style={{ width: '100%', marginTop: '40px' }}>
        <h3>Similar Products</h3>
        <div style={{ display: 'flex', gap: '20px' }}>
          {similarProducts.map((item) => (
            <div key={item.id} style={{ width: '23%', border: '1px solid #ccc', padding: '10px', borderRadius: '6px' }}>
              <img src={item.thumbnail} alt={item.title} style={{ width: '100%' }} />
              <h4 style={{ fontSize: '16px', margin: '10px 0' }}>{item.title}</h4>
              <p>₹{item.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
