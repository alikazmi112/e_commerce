const Coupon = require('../models/Coupon');

exports.create = async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
  const coupon = await Coupon.create(req.body);
  res.status(201).json(coupon);
};

exports.getAll = async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
  const coupons = await Coupon.find();
  res.json(coupons);
};

exports.update = async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
  const coupon = await Coupon.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(coupon);
};
