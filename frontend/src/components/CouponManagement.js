import React, { useEffect, useState } from 'react';

export default function CouponManagement() {
  const [coupons, setCoupons] = useState([]);
  const [form, setForm] = useState({ code: '', discount: '', expiresAt: '' });
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState('');
  const token = localStorage.getItem('token');

  const fetchCoupons = () => {
    fetch('/api/coupons', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setCoupons(data);
          setMessage('');
        } else {
          setCoupons([]);
          setMessage(data.message || 'Failed to fetch coupons.');
        }
      })
      .catch(() => {
        setCoupons([]);
        setMessage('Failed to fetch coupons.');
      });
  };

  useEffect(() => { fetchCoupons(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    const method = editId ? 'PATCH' : 'POST';
    const url = editId ? `/api/coupons/${editId}` : '/api/coupons';
    const res = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(form)
    });
    if (!res.ok) setMessage('Failed to save coupon.');
    else {
      setMessage(editId ? 'Coupon updated!' : 'Coupon created!');
      setForm({ code: '', discount: '', expiresAt: '' });
      setEditId(null);
      fetchCoupons();
    }
  };

  const handleEdit = (coupon) => {
    setEditId(coupon._id);
    setForm({
      code: coupon.code,
      discount: coupon.discount,
      expiresAt: coupon.expiresAt ? coupon.expiresAt.substring(0, 10) : ''
    });
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Coupon Management</h2>
      {message && <div className="mb-2 text-red-500">{message}</div>}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow mb-8">
        <div className="mb-2">
          <label className="block font-semibold">Code</label>
          <input className="w-full p-2 border rounded" value={form.code} onChange={e => setForm({ ...form, code: e.target.value })} required />
        </div>
        <div className="mb-2">
          <label className="block font-semibold">Discount (%)</label>
          <input type="number" className="w-full p-2 border rounded" value={form.discount} onChange={e => setForm({ ...form, discount: e.target.value })} required />
        </div>
        <div className="mb-2">
          <label className="block font-semibold">Expires At</label>
          <input type="date" className="w-full p-2 border rounded" value={form.expiresAt} onChange={e => setForm({ ...form, expiresAt: e.target.value })} />
        </div>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded mt-2">{editId ? 'Update' : 'Create'} Coupon</button>
        {editId && <button type="button" onClick={() => { setEditId(null); setForm({ code: '', discount: '', expiresAt: '' }); }} className="ml-2 bg-gray-400 text-white px-4 py-2 rounded mt-2">Cancel</button>}
      </form>
      <div>
        <h3 className="text-xl font-semibold mb-2">All Coupons</h3>
        {Array.isArray(coupons) && coupons.length > 0 ? (
          <table className="w-full mb-4">
            <thead>
              <tr>
                <th>Code</th>
                <th>Discount</th>
                <th>Expires At</th>
                <th>Active</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {coupons.map(coupon => (
                <tr key={coupon._id}>
                  <td>{coupon.code}</td>
                  <td>{coupon.discount}%</td>
                  <td>{coupon.expiresAt ? coupon.expiresAt.substring(0, 10) : 'N/A'}</td>
                  <td>{coupon.isActive ? 'Yes' : 'No'}</td>
                  <td>
                    <button onClick={() => handleEdit(coupon)} className="text-blue-500 mr-2">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : message ? null : (
          <div className="text-gray-500">No coupons found.</div>
        )}
      </div>
    </div>
  );
}
