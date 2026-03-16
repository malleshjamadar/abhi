import bcrypt from "bcryptjs";
import { query } from "../config/db.js";

export const createUser = async ({ email, username, password, fullName }) => {
  const passwordHash = await bcrypt.hash(password, 10);
  const result = await query(
    `INSERT INTO users (email, username, password_hash, full_name)
     VALUES ($1, $2, $3, $4)
     RETURNING id, email, username, full_name AS "fullName", bio, avatar_url AS "avatarUrl"`,
    [email, username, passwordHash, fullName]
  );

  return result.rows[0];
};

export const findUserByEmail = async (email) => {
  const result = await query("SELECT * FROM users WHERE email = $1 LIMIT 1", [email]);
  return result.rows[0];
};

export const storeRefreshToken = async (userId, token) => {
  await query(
    `INSERT INTO refresh_tokens (user_id, token, expires_at)
     VALUES ($1, $2, NOW() + INTERVAL '7 days')`,
    [userId, token]
  );
};

export const revokeRefreshToken = async (token) => {
  await query("DELETE FROM refresh_tokens WHERE token = $1", [token]);
};
