
const controller = require('../controllers/productController');
const express = require('express');
const upload = require('../middlewares/imageMiddleware');
const protectedRoute = require('../middlewares/AdminMiddleware');
const searchController = require('../controllers/searchController');
const router = express.Router();
router.post('/add-product', protectedRoute.AdminMiddleware, upload.single('image'), controller.createProduct);
router.get('/show-products', controller.getProducts);
router.get('/search-products', searchController.searchProducts);

module.exports = router;