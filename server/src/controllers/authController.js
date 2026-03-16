import asyncHandler from "express-async-handler";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { createUser, findUserByEmail, revokeRefreshToken, storeRefreshToken } from "../services/authService.js";
import { createAccessToken, createRefreshToken, createResetToken } from "../utils/tokens.js";

const signupSchema = z.object({
  email: z.string().email(),
  username: z.string().min(3).max(30),
  password: z.string().min(6),
  fullName: z.string().min(2).max(120)
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

export const signup = asyncHandler(async (req, res) => {
  const payload = signupSchema.parse(req.body);
  const existing = await findUserByEmail(payload.email);

  if (existing) {
    res.status(409);
    throw new Error("Email already registered");
  }

  const user = await createUser(payload);
  const accessToken = createAccessToken(user);
  const refreshToken = createRefreshToken(user);
  await storeRefreshToken(user.id, refreshToken);

  res.status(201).json({ user, accessToken, refreshToken });
});

export const login = asyncHandler(async (req, res) => {
  const payload = loginSchema.parse(req.body);
  const user = await findUserByEmail(payload.email);

  if (!user || !(await bcrypt.compare(payload.password, user.password_hash))) {
    res.status(401);
    throw new Error("Invalid credentials");
  }

  const safeUser = {
    id: user.id,
    email: user.email,
    username: user.username,
    fullName: user.full_name,
    bio: user.bio,
    avatarUrl: user.avatar_url
  };

  const accessToken = createAccessToken(safeUser);
  const refreshToken = createRefreshToken(safeUser);
  await storeRefreshToken(safeUser.id, refreshToken);

  res.json({ user: safeUser, accessToken, refreshToken });
});

export const logout = asyncHandler(async (req, res) => {
  const { refreshToken } = req.body;
  if (refreshToken) {
    await revokeRefreshToken(refreshToken);
  }
  res.json({ message: "Logged out successfully" });
});

export const forgotPassword = asyncHandler(async (req, res) => {
  const email = z.string().email().parse(req.body.email);
  const user = await findUserByEmail(email);

  if (!user) {
    res.json({ message: "If the account exists, a reset link will be sent." });
    return;
  }

  const resetToken = createResetToken(user);
  res.json({
    message: "Password reset token generated. Integrate email delivery in production.",
    resetToken
  });
});

export const resetPassword = asyncHandler(async (_req, res) => {
  res.json({ message: "Reset password endpoint placeholder. Verify token and update password here." });
});
