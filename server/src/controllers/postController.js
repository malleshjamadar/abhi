import asyncHandler from "express-async-handler";
import { randomUUID } from "crypto";
import { listFeedPosts } from "../services/postService.js";

export const createPost = asyncHandler(async (req, res) => {
  res.status(201).json({
    message: "Post created",
    post: {
      ...req.body,
      id: randomUUID()
    }
  });
});

export const updatePost = asyncHandler(async (req, res) => {
  res.json({ message: `Post ${req.params.postId} updated`, post: req.body });
});

export const deletePost = asyncHandler(async (req, res) => {
  res.json({ message: `Post ${req.params.postId} deleted` });
});

export const likePost = asyncHandler(async (req, res) => {
  res.json({ message: `Liked post ${req.params.postId}` });
});

export const commentOnPost = asyncHandler(async (req, res) => {
  res.status(201).json({
    message: `Comment added to ${req.params.postId}`,
    comment: req.body
  });
});

export const getFeed = asyncHandler(async (req, res) => {
  const posts = await listFeedPosts(req.user.id, Number(req.query.limit ?? 10), req.query.cursor ?? null);
  res.json({ posts, nextCursor: posts.at(-1)?.createdAt ?? null });
});
