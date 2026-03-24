const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const authController = require('../controllers/auth.controllers.js'); 
// For now, let's just create a placeholder controller

const registrationRules = [
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  body('username').notEmpty().withMessage('Username is required'),
];

// Define the route, applying the validation rules as middleware
router.post('/register', registrationRules, authController.registerUser);
router.post('/login', authController.loginUser); 

module.exports = router;