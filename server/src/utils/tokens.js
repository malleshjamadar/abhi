import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export const createAccessToken = (user) =>
  jwt.sign(
    { id: user.id, username: user.username, email: user.email },
    env.jwtAccessSecret,
    { expiresIn: "15m" }
  );

export const createRefreshToken = (user) =>
  jwt.sign({ id: user.id }, env.jwtRefreshSecret, { expiresIn: "7d" });

export const createResetToken = (user) =>
  jwt.sign({ id: user.id, email: user.email }, env.jwtResetSecret, { expiresIn: "30m" });
