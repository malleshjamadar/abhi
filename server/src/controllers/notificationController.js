import asyncHandler from "express-async-handler";

export const listNotifications = asyncHandler(async (_req, res) => {
  res.json({ notifications: [] });
});

export const markNotificationRead = asyncHandler(async (req, res) => {
  res.json({ message: `Notification ${req.params.notificationId} marked as read` });
});
