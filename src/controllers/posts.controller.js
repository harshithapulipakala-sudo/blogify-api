
const getAllPosts = (req, res) => {
  res.status(200).json({
    message: "All posts fetched successfully"
  });
};

const getPostById = async (req, res) => {
  const { postId } = req.params;

  res.status(200).json({
    message: `Fetching data for post with ID: ${postId}`
  });
};

module.exports = {
  getAllPosts,
  getPostById
};
