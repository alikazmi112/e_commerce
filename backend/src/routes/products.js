const express = require('express');
const router = express.Router();

const { auth } = require('../utils/middleware');
const productController = require('../controllers/productController');

router.get('/', productController.getAll);
router.get('/:id', productController.getOne);
router.post('/', auth, productController.create);
router.patch('/:id', auth, productController.update);
router.delete('/:id', auth, productController.remove);

module.exports = router;
