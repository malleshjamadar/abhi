import { query } from "../config/db.js";

export const listFeedPosts = async (userId, limit = 10, cursor = null) => {
  const params = [userId, limit];
  let cursorClause = "";

  if (cursor) {
    params.push(cursor);
    cursorClause = "AND p.created_at < $3";
  }

  const result = await query(
    `SELECT p.id, p.caption, p.media_url AS "mediaUrl", p.media_type AS "mediaType", p.created_at AS "createdAt",
            u.username, u.avatar_url AS "avatarUrl",
            COALESCE((SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id), 0) AS "likeCount",
            COALESCE((SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id), 0) AS "commentCount"
     FROM posts p
     JOIN users u ON u.id = p.user_id
     WHERE p.user_id IN (
       SELECT following_id FROM follows WHERE follower_id = $1
       UNION
       SELECT $1
     )
     ${cursorClause}
     ORDER BY p.created_at DESC
     LIMIT $2`,
    params
  );

  return result.rows;
};
