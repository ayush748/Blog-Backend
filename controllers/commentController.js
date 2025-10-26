const Post = require("../models/postModel");
const Comment = require("../models/commentModel");

// Create a Comment
exports.createComment = async (req, res) => {
  try {
    const { post, user, body } = req.body;

    // Create and save comment
    const comment = new Comment({ post, user, body });
    const savedComment = await comment.save();

    // Add comment to the post
    const updatedPost = await Post.findByIdAndUpdate(
      post,
      { $push: { comments: savedComment._id } },
      { new: true }
    )
      .populate("comments")
      .exec();

    res.json({
      success: true,
      post: updatedPost,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: "Error while creating comment",
    });
  }
};
