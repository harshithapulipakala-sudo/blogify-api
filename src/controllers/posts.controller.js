
const postsService = require("../services/posts.services");

// GET ALL POSTS
const getAllPosts = async (req, res, next) => {
  try {
    const posts = await postsService.getAllPosts();

    res.status(200).json({
      success: true,
      data: posts,
    });
  } catch (error) {
    next(error);
  }
};

// GET POST BY ID
const getPostById = async (req, res, next) => {
  try {
    const { postId } = req.params;

    const post = await postsService.getPostById(postId);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    res.status(200).json({
      success: true,
      data: post,
    });
  } catch (error) {
    next(error);
  }
};

// CREATE POST
const createPost = async (req, res, next) => {
  try {
    // attach logged-in user as author
    const postData = {
      ...req.body,
      author: req.user.id,
    };

    const newPost = await postsService.createPost(postData);

    res.status(201).json({
      success: true,
      data: newPost,
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE POST (WITH AUTHORIZATION)
const updatePost = async (req, res, next) => {
  try {
    const { postId } = req.params;
    const currentUserId = req.user.id;

    // 1. Get post
    const post = await postsService.getPostById(postId);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    // 2. Authorization check
    if (post.author._id.toString() !== currentUserId) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to update this post",
      });
    }

    // 3. Update
    const updatedPost = await postsService.updatePost(postId, req.body);

    res.status(200).json({
      success: true,
      data: updatedPost,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE POST (WITH AUTHORIZATION)
const deletePost = async (req, res, next) => {
  try {
    const { postId } = req.params;
    const currentUserId = req.user.id;

    // 1. Get post
    const post = await postsService.getPostById(postId);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    // 2. Authorization check
    if (post.author._id.toString() !== currentUserId) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to delete this post",
      });
    }

    // 3. Delete
    await postsService.deletePost(postId);

    res.status(200).json({
      success: true,
      message: "Post deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
};
