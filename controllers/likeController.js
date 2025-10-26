const Post = require("../models/postModel");
const Like = require("../models/likeModel");

// Like a Post
exports.likePost = async (req, res) => {
  try {
    const { post, user } = req.body;

    const like = new Like({ post, user });
    const savedLike = await like.save();

    const updatedPost = await Post.findByIdAndUpdate(
      post,
      { $push: { likes: savedLike._id } },
      { new: true }
    )
      .populate("likes")
      .exec();

    res.json({
      success: true,
      post: updatedPost,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: "Error while liking post",
    });
  }
};

// Unlike a Post
exports.unlikePost = async (req, res) => {
  try {
    const { post, like } = req.body;

    const deletedLike = await Like.findOneAndDelete({ post, _id: like });

    const updatedPost = await Post.findByIdAndUpdate(
      post,
      { $pull: { likes: deletedLike._id } },
      { new: true }
    );

    res.json({
      success: true,
      post: updatedPost,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: "Error while unliking post",
    });
  }
};
