import React, { useEffect, useState } from 'react';

export default function ProductManagement() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', price: '', category: '', description: '', stock: '', images: '' });
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState('');
  const token = localStorage.getItem('token');

  const fetchProducts = () => {
    fetch('/api/products')
      .then(res => res.json())
      .then(setProducts);
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    const method = editId ? 'PATCH' : 'POST';
    const url = editId ? `/api/products/${editId}` : '/api/products';
    const res = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ ...form, price: Number(form.price), stock: Number(form.stock), images: form.images.split(',').map(s => s.trim()) })
    });
    if (!res.ok) setMessage('Failed to save product.');
    else {
      setMessage(editId ? 'Product updated!' : 'Product created!');
      setForm({ name: '', price: '', category: '', description: '', stock: '', images: '' });
      setEditId(null);
      fetchProducts();
    }
  };

  const handleEdit = (product) => {
    setEditId(product._id);
    setForm({
      name: product.name,
      price: product.price,
      category: product.category,
      description: product.description,
      stock: product.stock,
      images: product.images.join(', ')
    });
  };

  const handleDelete = async (id) => {
    setMessage('');
    const res = await fetch(`/api/products/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!res.ok) setMessage('Failed to delete product.');
    fetchProducts();
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Product Management</h2>
      {message && <div className="mb-2 text-red-500">{message}</div>}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow mb-8">
        <div className="mb-2">
          <label className="block font-semibold">Name</label>
          <input className="w-full p-2 border rounded" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        </div>
        <div className="mb-2">
          <label className="block font-semibold">Price</label>
          <input type="number" className="w-full p-2 border rounded" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required />
        </div>
        <div className="mb-2">
          <label className="block font-semibold">Category</label>
          <input className="w-full p-2 border rounded" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} required />
        </div>
        <div className="mb-2">
          <label className="block font-semibold">Description</label>
          <input className="w-full p-2 border rounded" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
        </div>
        <div className="mb-2">
          <label className="block font-semibold">Stock</label>
          <input type="number" className="w-full p-2 border rounded" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} required />
        </div>
        <div className="mb-2">
          <label className="block font-semibold">Images (comma separated URLs)</label>
          <input className="w-full p-2 border rounded" value={form.images} onChange={e => setForm({ ...form, images: e.target.value })} />
        </div>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded mt-2">{editId ? 'Update' : 'Create'} Product</button>
        {editId && <button type="button" onClick={() => { setEditId(null); setForm({ name: '', price: '', category: '', description: '', stock: '', images: '' }); }} className="ml-2 bg-gray-400 text-white px-4 py-2 rounded mt-2">Cancel</button>}
      </form>
      <div>
        <h3 className="text-xl font-semibold mb-2">All Products</h3>
        <table className="w-full mb-4">
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Category</th>
              <th>Stock</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product._id}>
                <td>{product.name}</td>
                <td>${product.price}</td>
                <td>{product.category}</td>
                <td>{product.stock}</td>
                <td>
                  <button onClick={() => handleEdit(product)} className="text-blue-500 mr-2">Edit</button>
                  <button onClick={() => handleDelete(product._id)} className="text-red-500">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
