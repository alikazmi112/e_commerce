import React, { useEffect, useState } from 'react';

export default function Profile() {
  const [user, setUser] = useState({});
  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', address: '', phone: '' });
  const [passwords, setPasswords] = useState({ old: '', new: '' });
  const [message, setMessage] = useState('');
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetch('/api/users/me', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        setUser(data || {});
        setForm({
          name: data?.name || '',
          email: data?.email || '',
          address: data?.address || '',
          phone: data?.phone || ''
        });
      });
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setMessage('');
    const res = await fetch(`/api/users/${user._id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(form)
    });
    if (!res.ok) setMessage('Failed to update profile.');
    else setMessage('Profile updated!');
    setEdit(false);
  };

  // Password change logic placeholder (should be implemented in backend for real apps)
  const handleChangePassword = (e) => {
    e.preventDefault();
    setMessage('Password change feature not implemented in demo.');
  };


  return (
    <div className="py-12 px-4 max-w-xl mx-auto">
      <h2 className="text-3xl font-extrabold text-primary mb-8 text-center">My Profile</h2>
      <div className="bg-white/90 rounded-2xl shadow-lg p-8">
        {message && <div className="mb-4 text-red-500 text-center">{message}</div>}
        {!edit ? (
          <div>
            <div className="mb-3"><span className="font-semibold">Name:</span> {user.name}</div>
            <div className="mb-3"><span className="font-semibold">Email:</span> {user.email}</div>
            <div className="mb-3"><span className="font-semibold">Address:</span> {user.address}</div>
            <div className="mb-3"><span className="font-semibold">Phone:</span> {user.phone}</div>
            <button onClick={() => setEdit(true)} className="bg-gradient-to-r from-primary to-accent text-white px-6 py-2 rounded-full font-semibold shadow hover:from-accent hover:to-primary transition mt-2">Edit Profile</button>
          </div>
        ) : (
          <form onSubmit={handleUpdate}>
            <div className="mb-3">
              <label className="block font-semibold">Name</label>
              <input className="w-full p-3 border border-primary/30 rounded focus:ring-primary focus:border-primary" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div className="mb-3">
              <label className="block font-semibold">Email</label>
              <input className="w-full p-3 border border-primary/30 rounded focus:ring-primary focus:border-primary" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
            </div>
            <div className="mb-3">
              <label className="block font-semibold">Address</label>
              <input className="w-full p-3 border border-primary/30 rounded focus:ring-primary focus:border-primary" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
            </div>
            <div className="mb-3">
              <label className="block font-semibold">Phone</label>
              <input className="w-full p-3 border border-primary/30 rounded focus:ring-primary focus:border-primary" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div className="flex gap-2 mt-4">
              <button type="submit" className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-2 rounded-full font-semibold shadow hover:from-green-600 hover:to-green-700 transition">Save</button>
              <button type="button" onClick={() => setEdit(false)} className="bg-gray-200 text-gray-700 px-6 py-2 rounded-full font-semibold shadow hover:bg-gray-300 transition">Cancel</button>
            </div>
          </form>
        )}
        <form onSubmit={handleChangePassword} className="mt-8">
          <div className="mb-2 font-semibold">Change Password</div>
          <input type="password" placeholder="Old Password" className="w-full p-3 border border-primary/30 rounded focus:ring-primary focus:border-primary mb-3" value={passwords.old} onChange={e => setPasswords({ ...passwords, old: e.target.value })} />
          <input type="password" placeholder="New Password" className="w-full p-3 border border-primary/30 rounded focus:ring-primary focus:border-primary mb-3" value={passwords.new} onChange={e => setPasswords({ ...passwords, new: e.target.value })} />
          <button type="submit" className="w-full bg-gradient-to-r from-primary to-accent text-white py-3 rounded-full font-semibold shadow hover:from-accent hover:to-primary transition">Change Password</button>
        </form>
      </div>
    </div>
  );
}
