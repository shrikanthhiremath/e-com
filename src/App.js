import './App.css';
import Header from './components/Header';
import { Routes, Route, useLocation } from 'react-router-dom';
import Home from './page/Home';
import Login from './page/Login';
import Products from './components/Products';
import API from './components/API';
import Cart from './components/Cart';
import Wishlist from './components/Wishlist';
import TrendingProducts from './page/TrendingProducts';
import Categories from './page/Category';
import Footer from './components/Footer';
import ProductDetails from './page/ProductDetails';
import OfflineNotice from './page/Offline';
import Checkout from './components/Checkout';
import ProductInfo from './page/ProductInfo';


function App() {
  const location = useLocation();
  const hideHeaderFooter = location.pathname === '/'; 
  return (
    <div
      className="App"
      style={{ backgroundColor: '#a8dadc', minHeight: '100vh' }} 
    >
      <OfflineNotice/>
      {!hideHeaderFooter && <Header />}


      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/Products" element={<Products />} />
        <Route path="/API" element={<API />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/Trendingproducts" element={<TrendingProducts />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/checkout" element={<Checkout/>} />
        <Route path="/product/:id" element={<ProductInfo/>} />

      </Routes>

      {!hideHeaderFooter && <Footer />}
    </div>
  );
}

export default App;
