const express = require('express');
const router = express.Router();

const { auth } = require('../utils/middleware');
const couponController = require('../controllers/couponController');

router.post('/', auth, couponController.create);
router.get('/', auth, couponController.getAll);
router.patch('/:id', auth, couponController.update);

module.exports = router;
