import asyncHandler from "express-async-handler";

export const searchExplore = asyncHandler(async (req, res) => {
  res.json({
    query: req.query.q ?? "",
    users: [],
    hashtags: [],
    posts: []
  });
});

export const trendingPosts = asyncHandler(async (_req, res) => {
  res.json({ posts: [] });
});
