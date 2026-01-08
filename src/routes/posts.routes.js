const express = require("express");
const router = express.Router();

// Sample post data
const posts = [
  { id: 1, title: "First Post", content: "This is my first post" },
  { id: 2, title: "Second Post", content: "This is my second post" },
];

// GET /api/v1/posts
router.get("/", (req, res) => {
  res.status(200).json({
    message: "Posts retrieved successfully",
    posts,
  });
});

module.exports = router;
