import asyncHandler from "express-async-handler";

export const listConversations = asyncHandler(async (_req, res) => {
  res.json({ conversations: [] });
});

export const createConversation = asyncHandler(async (req, res) => {
  res.status(201).json({ message: "Conversation created", payload: req.body });
});

export const listMessages = asyncHandler(async (_req, res) => {
  res.json({ messages: [] });
});

export const sendMessage = asyncHandler(async (req, res) => {
  res.status(201).json({ message: "Message sent", payload: req.body });
});
