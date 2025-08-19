import React, { useState } from 'react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      localStorage.setItem('token', data.token);
      window.location = '/';
    } catch (err) {
      setError(err.message);
    }
  };


  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-100 py-12">
      <form onSubmit={handleSubmit} className="bg-white/90 p-8 rounded-2xl shadow-lg w-full max-w-sm">
        <h2 className="text-3xl font-extrabold text-primary mb-6 text-center">Login</h2>
        {error && <div className="text-red-500 mb-4 text-center">{error}</div>}
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="w-full mb-3 p-3 border border-primary/30 rounded focus:ring-primary focus:border-primary" required />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="w-full mb-6 p-3 border border-primary/30 rounded focus:ring-primary focus:border-primary" required />
        <button type="submit" className="w-full bg-gradient-to-r from-primary to-accent text-white py-3 rounded-full font-semibold shadow hover:from-accent hover:to-primary transition">Login</button>
      </form>
    </div>
  );
}
