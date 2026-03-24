//const express = require("express");
//const router = express.Router();

// Sample post data
//const posts = [
  //{ id: 1, title: "First Post", content: "This is my first post" },
  //{ id: 2, title: "Second Post", content: "This is my second post" },
//];

// GET /api/v1/posts
//router.get("/", (req, res) => {
  //res.status(200).json({
    //message: "Posts retrieved successfully",
    //posts,
 // });
//});

//module.exports = router;


// src/routes/posts.routes.js

//const express = require("express");
//const router = express.Router();

//const { getAllPosts } = require("../controllers/posts.controller");

//router.get("/", getAllPosts);

//module.exports = router;

const express = require("express");
const router = express.Router();
const {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
} = require("../controllers/posts.controller");

const protect = require("../middleware/auth.middleware");

// Static route FIRST
router.get("/", getAllPosts);

// Dynamic route AFTER
router.get("/:postId", getPostById);

//for db interaction
router.post("/",protect, createPost);
router.patch("/:postId", protect, updatePost);
router.delete("/:postId", protect, deletePost);



module.exports = router;









