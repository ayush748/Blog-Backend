const Post = require("../models/postModel");

// Create a Post
exports.createPost = async (req, res) => {
  try {
    const { title, body } = req.body;
    const post = new Post({ title, body });
    const savedPost = await post.save();

    res.json({
      success: true,
      post: savedPost,
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      error: "Error while creating post",
    });
  }
};

// Get All Posts
exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("likes")
      .populate("comments")
      .exec();

    res.json({
      success: true,
      data: posts,
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      error: "Error while fetching posts",
    });
  }
};
   