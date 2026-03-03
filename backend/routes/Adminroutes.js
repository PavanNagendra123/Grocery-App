
const controller = require('../controllers/AdminController');
const express = require('express');
const router = express.Router();
router.post('/register', controller.registerAdmin);
router.post('/login', controller.loginAdmin);
module.exports = router;