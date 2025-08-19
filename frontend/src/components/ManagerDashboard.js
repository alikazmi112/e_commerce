import React, { useEffect, useState } from 'react';

export default function ManagerDashboard() {
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState('');
  const token = localStorage.getItem('token');

  const fetchOrders = () => {
    fetch('/api/orders', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setOrders(data);
          setMessage('');
        } else {
          setOrders([]);
          setMessage(data.message || 'Failed to fetch orders.');
        }
      });
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateOrderStatus = async (id, status) => {
    setMessage('');
    const res = await fetch(`/api/orders/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ status })
    });
    if (!res.ok) setMessage('Failed to update order.');
    fetchOrders();
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Manager Dashboard</h2>
      {message && <div className="mb-2 text-red-500">{message}</div>}
      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-2">All Orders</h3>
        {message && <div className="mb-2 text-red-500">{message}</div>}
        {Array.isArray(orders) && orders.length > 0 ? (
          <div className="space-y-4">
            {orders.map(order => (
              <div key={order._id} className="border rounded p-4 bg-white">
                <div>Order #{order._id} | User: {order.user?.email}</div>
                <div>Status: <span className="font-bold">{order.status}</span></div>
                <select value={order.status} onChange={e => updateOrderStatus(order._id, e.target.value)} className="border p-1 rounded">
                  <option>Processing</option>
                  <option>Shipped</option>
                  <option>Delivered</option>
                </select>
                <div>Placed: {new Date(order.createdAt).toLocaleString()}</div>
                <div>Payment: {order.paymentMethod} ({order.paymentStatus})</div>
                <div>Items: {order.products.map(item => `${item.product?.name} x${item.quantity}`).join(', ')}</div>
                <div>Total: ${order.total.toFixed(2)}</div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
