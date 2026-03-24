
const Post = require("../models/posts.model");
const users=require("../models/users.model");

// GET ALL
//const getAllPosts = async () => {
  //return await Post.find();
//};

// GET BY ID
//const getPostById = async (id) => {
  //return await Post.findById(id);
//};

// GET ALL
const getAllPosts = async () => {
  return await Post.find()
    .populate("author", "username");   
};

// GET BY ID
const getPostById = async (id) => {
  return await Post.findById(id)
    .populate("author", "name email")
      
};


// CREATE
const createPost = async (postData) => {
  return await Post.create(postData);
};

// UPDATE
const updatePost = async (id, updateData) => {
  return await Post.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  });
};

// DELETE
const deletePost = async (id) => {
  return await Post.findByIdAndDelete(id);
}; 

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
};