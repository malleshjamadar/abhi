import { Router } from "express";
import {
  followUser,
  getProfile,
  listFollowers,
  listFollowing,
  unfollowUser,
  updateProfile
} from "../controllers/profileController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/:username", getProfile);
router.put("/me", requireAuth, updateProfile);
router.post("/:userId/follow", requireAuth, followUser);
router.delete("/:userId/follow", requireAuth, unfollowUser);
router.get("/:userId/followers", requireAuth, listFollowers);
router.get("/:userId/following", requireAuth, listFollowing);

export default router;
