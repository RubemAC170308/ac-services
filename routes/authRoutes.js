const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { redirectIfLogged } = require('../middleware/auth');

router.get('/login', redirectIfLogged, authController.loginForm);
router.post('/login', authController.login);
router.get('/logout', authController.logout);

module.exports = router;
