const express = require('express');
const router = express.Router();
const { body } = require('express-validator');

const userController = require('../controllers/users.controllers');

router.use((req, res, next) => {
  console.log('Users router hit:', req.method, req.originalUrl);
  next();
});
 
// Validation rules
const registrationRules = [
  body('email')
    .isEmail()
    .withMessage('Please provide a valid email address'),

  body('password')
    .isLength({ min: 5 })
    .withMessage('Password must be at least 5 characters long')
];

// ✅ GET /api/v1/users
router.get('/', (req, res) => {
  res.json({
    message: 'Users route is working'
  });
});

// ✅ POST /api/v1/users/register
router.post('/register', registrationRules, userController.registerUser);

module.exports = router;
