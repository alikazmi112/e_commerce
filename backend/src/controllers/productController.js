const Product = require('../models/Product');

exports.getAll = async (req, res) => {
  try {
    const { category, min, max, sort, search } = req.query;
    let filter = {};
    if (category) filter.category = category;
    if (min || max) filter.price = {};
    if (min) filter.price.$gte = Number(min);
    if (max) filter.price.$lte = Number(max);
    if (search) filter.name = { $regex: search, $options: 'i' };
    let query = Product.find(filter);
    if (sort) query = query.sort({ [sort]: -1 });
    const products = await query.exec();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getOne = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.create = async (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'manager') return res.status(403).json({ message: 'Forbidden' });
  try {
    let body = { ...req.body };
    // Ensure images is always a non-empty array with a valid URL or a default
    if (!Array.isArray(body.images)) {
      if (typeof body.images === 'string' && body.images.trim() !== '') {
        body.images = body.images.split(',').map(s => s.trim()).filter(Boolean);
      } else {
        body.images = [];
      }
    }
    if (!body.images.length || !body.images[0] || !body.images[0].startsWith('http')) {
      body.images = ['https://via.placeholder.com/300x200?text=No+Image'];
    }
    const product = await Product.create(body);
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'manager') return res.status(403).json({ message: 'Forbidden' });
  try {
    let body = { ...req.body };
    if (!Array.isArray(body.images)) {
      if (typeof body.images === 'string' && body.images.trim() !== '') {
        body.images = body.images.split(',').map(s => s.trim()).filter(Boolean);
      } else {
        body.images = [];
      }
    }
    if (!body.images.length || !body.images[0] || !body.images[0].startsWith('http')) {
      body.images = ['https://via.placeholder.com/300x200?text=No+Image'];
    }
    const product = await Product.findByIdAndUpdate(req.params.id, body, { new: true });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.remove = async (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'manager') return res.status(403).json({ message: 'Forbidden' });
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
