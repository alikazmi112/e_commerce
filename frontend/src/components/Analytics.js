import React, { useEffect, useState } from 'react';

export default function Analytics() {
  const [stats, setStats] = useState({ totalSales: 0, totalOrders: 0, totalUsers: 0, topProducts: [] });
  const token = localStorage.getItem('token');


  useEffect(() => {
    fetch('/api/analytics', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => res.json())
      .then(data => {
        if (data && typeof data.totalSales === 'number') {
          setStats(data);
        } else {
          setStats({ totalSales: 0, totalOrders: 0, totalUsers: 0, topProducts: [] });
        }
      })
      .catch(() => {
        setStats({ totalSales: 0, totalOrders: 0, totalUsers: 0, topProducts: [] });
      });
  }, []);

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Analytics & Reports</h2>
  <div className="mb-4">Total Sales: <span className="font-bold">${(stats.totalSales || 0).toFixed(2)}</span></div>
  <div className="mb-4">Total Orders: <span className="font-bold">{stats.totalOrders || 0}</span></div>
  <div className="mb-4">Total Users: <span className="font-bold">{stats.totalUsers || 0}</span></div>
      <div>
        <h3 className="text-xl font-semibold mb-2">Top Products</h3>
        <ul className="list-disc ml-6">
          {stats.topProducts.map(p => (
            <li key={p._id}>{p.name} - Sold: {p.sold}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
