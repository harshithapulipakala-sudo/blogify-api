const getAllPosts = (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      message: "All posts fetched successfully",
    },
  });
};

const getPostById = async (req, res) => {
  const { postId } = req.params;

  res.status(200).json({
    success: true,
    data: {
      postId: postId,
    },
  });
};

module.exports = {
  getAllPosts,
  getPostById,
};
