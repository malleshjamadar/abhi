import asyncHandler from "express-async-handler";

export const getProfile = asyncHandler(async (req, res) => {
  res.json({
    profile: {
      username: req.params.username,
      bio: "Creator, traveler, and coffee person.",
      avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
      followers: 842,
      following: 310,
      posts: 56
    }
  });
});

export const updateProfile = asyncHandler(async (req, res) => {
  res.json({
    message: "Profile updated",
    payload: req.body
  });
});

export const followUser = asyncHandler(async (req, res) => {
  res.json({ message: `Now following ${req.params.userId}` });
});

export const unfollowUser = asyncHandler(async (req, res) => {
  res.json({ message: `Unfollowed ${req.params.userId}` });
});

export const listFollowers = asyncHandler(async (_req, res) => {
  res.json({ followers: [] });
});

export const listFollowing = asyncHandler(async (_req, res) => {
  res.json({ following: [] });
});
