const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String }, // Not required for Google login
  googleId: { type: String },
  role: { type: String, enum: ['customer', 'admin', 'manager'], default: 'customer' },
  address: { type: String },
  phone: { type: String },
  avatar: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
