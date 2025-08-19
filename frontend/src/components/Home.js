import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('/api/products?limit=4')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setProducts(data.slice(0, 4));
        else setProducts([]);
      });
  }, []);

  const addToCart = async (productId) => {
    const token = localStorage.getItem('token');
    await fetch('/api/cart/add', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ productId, quantity: 1 })
    });
    alert('Added to cart!');
  };

  return (
    <div className="relative min-h-[80vh] flex flex-col justify-center items-center bg-gradient-to-br from-blue-100 via-white to-indigo-100 overflow-hidden">
      {/* Hero Section */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1515168833906-d2a3b82b1e5e?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center opacity-20 z-0" />
      <div className="relative z-10 flex flex-col items-center text-center py-24 px-4">
        <h1 className="text-5xl md:text-6xl font-extrabold text-primary drop-shadow mb-4">Shop the Best Products</h1>
        <p className="text-lg md:text-2xl text-gray-700 mb-8 max-w-2xl">Discover amazing deals, fast delivery, and a seamless shopping experience. Your one-stop shop for everything you need!</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link to="/products" className="px-8 py-3 bg-primary hover:bg-primary-dark text-white rounded-full text-lg font-semibold shadow-lg transition">Browse Products</Link>
          <Link to="/register" className="px-8 py-3 bg-white border border-primary text-primary rounded-full text-lg font-semibold shadow-lg hover:bg-primary hover:text-white transition">Sign Up</Link>
        </div>
      </div>

      {/* Featured Products Section */}
      <div className="relative z-10 w-full max-w-5xl mx-auto mt-16">
        <h2 className="text-2xl font-bold text-center mb-8 text-primary">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {products.map(product => (
            <div key={product._id} className="bg-white rounded-2xl shadow-lg p-4 flex flex-col group hover:shadow-2xl transition relative overflow-hidden">
              <div className="h-40 w-full flex items-center justify-center mb-4 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl overflow-hidden">
                {product.images && Array.isArray(product.images) && product.images.length > 0 && product.images[0] && product.images[0].startsWith('http') ? (
                  <img src={product.images[0]} alt={product.name} className="object-contain h-36 w-full group-hover:scale-105 transition" onError={e => { e.target.onerror = null; e.target.src = 'https://via.placeholder.com/150?text=No+Image'; }} />
                ) : (
                  <img src="https://via.placeholder.com/150?text=No+Image" alt="No Image" className="object-contain h-36 w-full opacity-60" />
                )}
              </div>
              <h3 className="font-bold text-lg mb-1 text-gray-900 truncate">{product.name}</h3>
              <p className="text-gray-500 text-sm mb-2 truncate">{product.category}</p>
              <p className="text-gray-600 text-xs mb-2 line-clamp-2">{product.description}</p>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-primary font-bold text-xl">${product.price}</span>
                {product.discount > 0 && (
                  <span className="text-gray-400 line-through text-sm">${(product.price / (1 - product.discount / 100)).toFixed(2)}</span>
                )}
              </div>
              <button
                className="mt-auto px-6 py-2 bg-gradient-to-r from-primary to-accent text-white rounded-full font-semibold shadow hover:from-accent hover:to-primary transition"
                onClick={() => addToCart(product._id)}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
        {products.length === 0 && (
          <div className="text-center text-gray-500 mt-12">No featured products found.</div>
        )}
      </div>

      {/* Testimonials */}
      <div className="relative z-10 w-full max-w-4xl mx-auto mt-20 mb-12">
        <h2 className="text-2xl font-bold text-center mb-6 text-primary">What Our Customers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/90 rounded-lg shadow p-4">
            <div className="italic text-gray-700 mb-2">“Amazing selection and super fast delivery. My go-to shop!”</div>
            <div className="text-sm font-semibold text-primary">— Sarah K.</div>
          </div>
          <div className="bg-white/90 rounded-lg shadow p-4">
            <div className="italic text-gray-700 mb-2">“Checkout was easy and secure. Highly recommend!”</div>
            <div className="text-sm font-semibold text-primary">— Mike D.</div>
          </div>
          <div className="bg-white/90 rounded-lg shadow p-4">
            <div className="italic text-gray-700 mb-2">“Great deals and excellent customer support.”</div>
            <div className="text-sm font-semibold text-primary">— Priya S.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
