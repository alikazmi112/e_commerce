import React, { useEffect, useState } from 'react';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetch('/api/orders/my', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(setOrders);
  }, []);


  return (
    <div className="py-12 px-4 max-w-4xl mx-auto">
      <h2 className="text-3xl font-extrabold text-primary mb-8 text-center">Order History</h2>
      {orders.length === 0 ? (
        <div className="text-gray-500 text-center py-12">No orders found.</div>
      ) : (
        <div className="grid grid-cols-1 gap-8">
          {orders.map(order => (
            <div key={order._id} className="bg-white/90 rounded-2xl shadow-lg p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                <div className="font-semibold text-lg">Order #{order._id}</div>
                <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold 
                  ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' : order.status === 'Shipped' ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-700'}`}>{order.status}</div>
              </div>
              <div className="text-gray-500 text-sm mb-2">Placed: {new Date(order.createdAt).toLocaleString()}</div>
              <div className="text-gray-700 mb-2">Payment: <span className="font-semibold">{order.paymentMethod}</span> <span className="text-xs">({order.paymentStatus})</span></div>
              <div className="mb-2">
                <div className="font-semibold mb-1">Items:</div>
                <ul className="list-disc ml-6">
                  {order.products.map(item => (
                    <li key={item.product?._id} className="mb-1">
                      <span className="font-medium">{item.product?.name}</span> x {item.quantity} <span className="text-gray-400">(${item.price} each)</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mb-2">Total: <span className="font-bold text-primary">${order.total.toFixed(2)}</span></div>
              <div className="text-gray-500 text-sm">Delivery: {order.deliveryDetails?.name}, {order.deliveryDetails?.address}, {order.deliveryDetails?.phone}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
