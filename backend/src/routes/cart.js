const express = require('express');
const router = express.Router();
const { auth } = require('../utils/middleware');
const cartController = require('../controllers/cartController');

router.get('/', auth, cartController.getCart);
router.post('/add', auth, cartController.addToCart);
router.patch('/update', auth, cartController.updateCart);
router.post('/apply-coupon', auth, cartController.applyCoupon);
router.delete('/clear', auth, cartController.clearCart);

module.exports = router;
