import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';




import Layout from './components/Layout';
import Home from './components/Home';
import Login from './components/Login';
import Register from './components/Register';
import Products from './components/Products';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import Orders from './components/Orders';
import Profile from './components/Profile';
import AdminDashboard from './components/AdminDashboard';
import ManagerDashboard from './components/ManagerDashboard';
import ProductManagement from './components/ProductManagement';
import Analytics from './components/Analytics';
import CouponManagement from './components/CouponManagement';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/manager" element={<ManagerDashboard />} />
          <Route path="/manage-products" element={<ProductManagement />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/manage-coupons" element={<CouponManagement />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
