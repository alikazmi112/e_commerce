import React, { useEffect, useState } from 'react';

export default function Cart() {
  const [cart, setCart] = useState({ items: [] });
  const [coupon, setCoupon] = useState('');
  const [message, setMessage] = useState('');
  const token = localStorage.getItem('token');

  const fetchCart = async () => {
    const res = await fetch('/api/cart', {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    setCart(data || { items: [] });
  };

  useEffect(() => { fetchCart(); }, []);

  const updateQuantity = async (productId, quantity) => {
    await fetch('/api/cart/update', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ productId, quantity })
    });
    fetchCart();
  };

  const removeItem = async (productId) => {
    await updateQuantity(productId, 0);
  };

  const clearCart = async () => {
    await fetch('/api/cart/clear', {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchCart();
  };

  const applyCoupon = async () => {
    setMessage('');
    const res = await fetch('/api/cart/apply-coupon', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ code: coupon })
    });
    const data = await res.json();
    if (!res.ok) setMessage(data.message);
    else {
      setMessage('Coupon applied!');
      fetchCart();
    }
  };

  const total = cart.items.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0);


  return (
    <div className="py-12 px-4 max-w-3xl mx-auto">
      <h2 className="text-3xl font-extrabold text-primary mb-8 text-center">Your Cart</h2>
      <div className="bg-white/90 rounded-2xl shadow-lg p-6">
        {cart.items.length === 0 ? (
          <div className="text-gray-500 text-center py-12">Your cart is empty.</div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full mb-4 text-sm">
                <thead>
                  <tr className="bg-gradient-to-r from-primary/10 to-accent/10">
                    <th className="text-left py-2 px-2 font-semibold">Product</th>
                    <th className="py-2 px-2 font-semibold">Price</th>
                    <th className="py-2 px-2 font-semibold">Quantity</th>
                    <th className="py-2 px-2 font-semibold">Total</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {cart.items.map(item => (
                    <tr key={item.product._id} className="border-b last:border-b-0">
                      <td className="py-2 px-2 font-medium flex items-center gap-2">
                        {item.product.images && item.product.images.length > 0 && (
                          <img src={item.product.images[0]} alt={item.product.name} className="w-10 h-10 object-cover rounded" />
                        )}
                        {item.product.name}
                      </td>
                      <td className="py-2 px-2 text-primary font-bold">${item.product.price}</td>
                      <td className="py-2 px-2">
                        <input type="number" min="1" value={item.quantity} onChange={e => updateQuantity(item.product._id, Number(e.target.value))} className="w-16 p-1 border border-primary/30 rounded focus:ring-primary focus:border-primary" />
                      </td>
                      <td className="py-2 px-2 font-semibold">${(item.product.price * item.quantity).toFixed(2)}</td>
                      <td className="py-2 px-2">
                        <button onClick={() => removeItem(item.product._id)} className="text-red-500 hover:underline font-semibold">Remove</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mb-4 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
              <div className="text-lg">Subtotal: <span className="font-bold text-primary">${total.toFixed(2)}</span></div>
              <div className="flex gap-2">
                <input placeholder="Coupon code" value={coupon} onChange={e => setCoupon(e.target.value)} className="p-2 border border-primary/30 rounded focus:ring-primary focus:border-primary" />
                <button onClick={applyCoupon} className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 rounded-full font-semibold shadow hover:from-green-600 hover:to-green-700 transition">Apply Coupon</button>
              </div>
            </div>
            {message && <div className="text-red-500 mb-2 text-center">{message}</div>}
            <div className="flex flex-col md:flex-row gap-2 justify-end mt-4">
              <button onClick={clearCart} className="bg-gray-200 text-gray-700 px-4 py-2 rounded-full font-semibold shadow hover:bg-gray-300 transition">Clear Cart</button>
              <a href="/checkout" className="bg-gradient-to-r from-primary to-accent text-white px-6 py-2 rounded-full font-semibold shadow hover:from-accent hover:to-primary transition text-center">Proceed to Checkout</a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
