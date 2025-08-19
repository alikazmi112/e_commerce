
import React, { useEffect, useState } from 'react';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [min, setMin] = useState('');
  const [max, setMax] = useState('');

  useEffect(() => {
    fetch(`/api/products?search=${search}&category=${category}&min=${min}&max=${max}`)
      .then(res => res.json())
      .then(setProducts);
  }, [search, category, min, max]);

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
    <div className="py-12 px-4 max-w-7xl mx-auto">
      <h2 className="text-3xl font-extrabold text-primary mb-8 text-center">Shop Products</h2>
      {/* Filter Bar */}
      <div className="flex flex-wrap gap-2 md:gap-4 mb-8 justify-center items-center bg-white/80 rounded-xl shadow p-4">
        <input placeholder="Search" value={search} onChange={e => setSearch(e.target.value)} className="p-2 border border-primary/30 rounded focus:ring-primary focus:border-primary w-40" />
        <input placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} className="p-2 border border-primary/30 rounded focus:ring-primary focus:border-primary w-40" />
        <input placeholder="Min Price" value={min} onChange={e => setMin(e.target.value)} className="p-2 border border-primary/30 rounded focus:ring-primary focus:border-primary w-28" />
        <input placeholder="Max Price" value={max} onChange={e => setMax(e.target.value)} className="p-2 border border-primary/30 rounded focus:ring-primary focus:border-primary w-28" />
      </div>
      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map(product => (
          <div key={product._id} className="bg-white rounded-2xl shadow-lg p-4 flex flex-col group hover:shadow-2xl transition relative overflow-hidden">
            {/* Product Image */}
            <div className="h-40 w-full flex items-center justify-center mb-4 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl overflow-hidden">
              {product.images && Array.isArray(product.images) && product.images.length > 0 && product.images[0] && product.images[0].startsWith('http') ? (
                <img src={product.images[0]} alt={product.name} className="object-contain h-36 w-full group-hover:scale-105 transition" onError={e => { e.target.onerror = null; e.target.src = 'https://via.placeholder.com/150?text=No+Image'; }} />
              ) : (
                <img src="https://via.placeholder.com/150?text=No+Image" alt="No Image" className="object-contain h-36 w-full opacity-60" />
              )}
            </div>
            {/* Badges */}
            <div className="absolute top-4 left-4 flex gap-2">
              {product.discount > 0 && (
                <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">-{product.discount}%</span>
              )}
              {product.popularity > 10 && (
                <span className="bg-yellow-400 text-white text-xs font-bold px-2 py-1 rounded-full">Popular</span>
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
        <div className="text-center text-gray-500 mt-12">No products found.</div>
      )}
    </div>
  );
}
