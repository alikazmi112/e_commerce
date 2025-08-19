import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';


const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/cart', label: 'Cart' },
  { to: '/orders', label: 'Orders' },
  { to: '/profile', label: 'Profile' },
];

const adminLinks = [
  { to: '/admin', label: 'Dashboard' },
  { to: '/manage-products', label: 'Products' },
  { to: '/manage-coupons', label: 'Coupons' },
  { to: '/analytics', label: 'Analytics' },
];

const managerLinks = [
  { to: '/manager', label: 'Dashboard' },
  { to: '/manage-products', label: 'Products' },
  { to: '/analytics', label: 'Analytics' },
];




export default function Layout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  // For demo: show admin/manager links if on those routes
  const isAdmin = location.pathname.startsWith('/admin') || location.pathname.startsWith('/manage-products') || location.pathname.startsWith('/manage-coupons') || location.pathname.startsWith('/analytics');
  const isManager = location.pathname.startsWith('/manager');

  const isLoggedIn = !!localStorage.getItem('token');
  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-gradient-to-br from-blue-50 via-white to-indigo-100">
      <header className="bg-white/90 shadow sticky top-0 z-20 backdrop-blur">
        <nav className="max-w-7xl mx-auto flex items-center justify-between py-4 px-4">
          <div className="text-2xl font-extrabold text-primary tracking-tight flex items-center gap-2">
            <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M13 5v6h6" /></svg>
            E-Commerce
          </div>
          <div className="hidden md:flex space-x-2 lg:space-x-4 items-center">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3 py-2 rounded-lg hover:bg-primary/10 transition font-medium ${location.pathname === link.to ? 'bg-primary text-white' : 'text-gray-700'}`}
              >
                {link.label}
              </Link>
            ))}
            {(isAdmin || isManager) && (
              <div className="relative group">
                <button className="px-3 py-2 rounded-lg font-medium text-gray-700 hover:bg-primary/10 focus:outline-none flex items-center">
                  {isAdmin ? 'Admin' : 'Manager'}
                  <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                </button>
                <div className="absolute left-0 mt-2 w-48 bg-white border rounded-lg shadow-lg opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition z-30">
                  {(isAdmin ? adminLinks : managerLinks).map(link => (
                    <Link
                      key={link.to}
                      to={link.to}
                      className={`block px-4 py-2 hover:bg-primary/10 rounded-lg ${location.pathname === link.to ? 'bg-primary text-white' : 'text-gray-700'}`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
            {isLoggedIn && (
              <button onClick={handleLogout} className="ml-4 px-4 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition">Logout</button>
            )}
          </div>
          {/* Mobile menu button */}
          <div className="md:hidden">
            {/* For a real app, add a mobile menu here */}
          </div>
        </nav>
      </header>
      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        {children}
      </main>
      <footer className="bg-gradient-to-r from-primary via-accent to-primary-dark text-white py-8 mt-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-4 gap-4">
          <div className="flex items-center gap-2 text-lg font-bold">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M13 5v6h6" /></svg>
            E-Commerce
          </div>
          <div className="flex flex-wrap gap-4 text-sm">
            <a href="/" className="hover:underline">Home</a>
            <a href="/products" className="hover:underline">Products</a>
            <a href="/cart" className="hover:underline">Cart</a>
            <a href="/orders" className="hover:underline">Orders</a>
            <a href="/profile" className="hover:underline">Profile</a>
            <a href="/admin" className="hover:underline">Admin</a>
            <a href="/manager" className="hover:underline">Manager</a>
          </div>
          <div className="text-xs text-white/80">&copy; {new Date().getFullYear()} E-Commerce. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
