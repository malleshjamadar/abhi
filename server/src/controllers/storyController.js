import asyncHandler from "express-async-handler";

export const createStory = asyncHandler(async (req, res) => {
  res.status(201).json({
    message: "Story created",
    story: {
      ...req.body,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
    }
  });
});

export const listStories = asyncHandler(async (_req, res) => {
  res.json({ stories: [] });
});
