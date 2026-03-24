const express = require('express');
const mongoose = require("mongoose");
const router = express.Router();

// Feature routers
const usersRouter = require('./users.routes');
const postsRouter = require('./posts.routes');
const authRouter = require('./auth.routes');
const protect = require('../middleware/auth.middleware');

// --------------------
// Utility / Base Routes
// --------------------
router.get('/about', (req, res) => {
  res.send('About page');
});

router.get('/error-test', (req, res, next) => {
  next(new Error('Internal server error'));
});

router.get("/test-db", async (req, res) => {
  try {
    const test = await mongoose.connection.db
      .collection("test")
      .insertOne({ name: "Harsh", createdAt: new Date() });

    res.json({ message: "Inserted!", test });
  } catch (error) {
    res.json({ error: error.message });
  }
});

// --------------------
// Feature Routes
// --------------------
router.use('/users', usersRouter);

router.use('/posts', postsRouter);
///--- for auth routes
router.use('/auth', authRouter);




module.exports = router;
