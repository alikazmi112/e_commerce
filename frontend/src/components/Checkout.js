import React, { useEffect, useState } from 'react';

export default function Checkout() {
  const [cart, setCart] = useState({ items: [] });
  const [delivery, setDelivery] = useState({ name: '', address: '', phone: '' });
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [message, setMessage] = useState('');
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetch('/api/cart', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(setCart);
  }, []);

  const total = cart.items.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0);

  const handleOrder = async (e) => {
    e.preventDefault();
    setMessage('');
    if (!delivery.name || !delivery.address || !delivery.phone) {
      setMessage('Please fill all delivery details.');
      return;
    }
    const products = cart.items.map(item => ({
      product: item.product._id,
      quantity: item.quantity,
      price: item.product.price
    }));
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        products,
        total,
        deliveryDetails: delivery,
        paymentMethod
      })
    });
    const data = await res.json();
    if (!res.ok) setMessage(data.message);
    else {
      setMessage('Order placed successfully!');
      await fetch('/api/cart/clear', {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      setTimeout(() => window.location = '/orders', 1500);
    }
  };


  return (
    <div className="py-12 px-4 max-w-xl mx-auto">
      <h2 className="text-3xl font-extrabold text-primary mb-8 text-center">Checkout</h2>
      <div className="bg-white/90 rounded-2xl shadow-lg p-8">
        {cart.items.length === 0 ? (
          <div className="text-gray-500 text-center py-12">Your cart is empty.</div>
        ) : (
          <form onSubmit={handleOrder}>
            <div className="mb-4">
              <label className="block mb-1 font-semibold">Name</label>
              <input className="w-full p-3 border border-primary/30 rounded focus:ring-primary focus:border-primary" value={delivery.name} onChange={e => setDelivery({ ...delivery, name: e.target.value })} required />
            </div>
            <div className="mb-4">
              <label className="block mb-1 font-semibold">Address</label>
              <input className="w-full p-3 border border-primary/30 rounded focus:ring-primary focus:border-primary" value={delivery.address} onChange={e => setDelivery({ ...delivery, address: e.target.value })} required />
            </div>
            <div className="mb-4">
              <label className="block mb-1 font-semibold">Phone</label>
              <input className="w-full p-3 border border-primary/30 rounded focus:ring-primary focus:border-primary" value={delivery.phone} onChange={e => setDelivery({ ...delivery, phone: e.target.value })} required />
            </div>
            <div className="mb-4">
              <label className="block mb-1 font-semibold">Payment Method</label>
              <select className="w-full p-3 border border-primary/30 rounded focus:ring-primary focus:border-primary" value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)}>
                <option>Cash on Delivery</option>
                <option>PayPal</option>
                <option>Stripe</option>
              </select>
            </div>
            <div className="mb-4 text-lg">Total: <span className="font-bold text-primary">${total.toFixed(2)}</span></div>
            {message && <div className="mb-2 text-red-500 text-center">{message}</div>}
            <button type="submit" className="w-full bg-gradient-to-r from-primary to-accent text-white py-3 rounded-full font-semibold shadow hover:from-accent hover:to-primary transition">Place Order</button>
          </form>
        )}
      </div>
    </div>
  );
}
