const express = require('express');
const router = express.Router();

const { auth } = require('../utils/middleware');
const orderController = require('../controllers/orderController');

router.post('/', auth, orderController.placeOrder);
router.get('/my', auth, orderController.getMyOrders);
router.get('/', auth, orderController.getAllOrders);
router.patch('/:id', auth, orderController.updateStatus);

module.exports = router;
