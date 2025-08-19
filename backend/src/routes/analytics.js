const express = require('express');
const router = express.Router();
const { auth } = require('../utils/middleware');
const Order = require('../models/Order');
const User = require('../models/User');
const Product = require('../models/Product');

router.get('/', auth, async (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'manager') return res.status(403).json({ message: 'Forbidden' });
  const totalSales = (await Order.aggregate([
    { $group: { _id: null, total: { $sum: '$total' } } }
  ]))[0]?.total || 0;
  const totalOrders = await Order.countDocuments();
  const totalUsers = await User.countDocuments();
  const topProducts = await Order.aggregate([
    { $unwind: '$products' },
    { $group: { _id: '$products.product', sold: { $sum: '$products.quantity' } } },
    { $sort: { sold: -1 } },
    { $limit: 5 },
    { $lookup: { from: 'products', localField: '_id', foreignField: '_id', as: 'product' } },
    { $unwind: '$product' },
    { $project: { _id: 1, name: '$product.name', sold: 1 } }
  ]);
  res.json({ totalSales, totalOrders, totalUsers, topProducts });
});

module.exports = router;
