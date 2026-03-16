import { Router } from "express";
import {
  commentOnPost,
  createPost,
  deletePost,
  likePost,
  updatePost
} from "../controllers/postController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.post("/", requireAuth, createPost);
router.put("/:postId", requireAuth, updatePost);
router.delete("/:postId", requireAuth, deletePost);
router.post("/:postId/likes", requireAuth, likePost);
router.post("/:postId/comments", requireAuth, commentOnPost);

export default router;
