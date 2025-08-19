
const express = require('express');
const router = express.Router();
const { auth } = require('../utils/middleware');
const userController = require('../controllers/userController');

// Get current user profile
router.get('/me', auth, async (req, res) => {
	const user = await require('../models/User').findById(req.user.id);
	res.json(user);
});

router.get('/', auth, userController.getAll);
router.patch('/:id', auth, userController.update);
router.delete('/:id', auth, userController.remove);

module.exports = router;
