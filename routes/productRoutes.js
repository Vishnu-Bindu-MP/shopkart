const express = require('express');
const controller = require('../controllers/productController');
const { authenticate, requireAdmin } = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/', controller.getProducts);
router.get('/:id', controller.getProduct);
router.post('/', authenticate, requireAdmin, controller.createProduct);

module.exports = router;