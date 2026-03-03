const controller = require('../controllers/CartController');
const express = require('express');
const email = require('../middlewares/EmaiMiddleware');
const router = express.Router();
router.post('/add-to-cart', email.emailMiddleware, controller.addToCart);
router.get('/cart-items', email.emailMiddleware, controller.getCartItems);
router.delete('/remove-from-cart/:productId', email.emailMiddleware, controller.removeFromCart);
router.put('/update-cart', email.emailMiddleware, controller.updateQuantity);
module.exports = router;