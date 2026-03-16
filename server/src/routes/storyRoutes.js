import { Router } from "express";
import { createStory, listStories } from "../controllers/storyController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/", requireAuth, listStories);
router.post("/", requireAuth, createStory);

export default router;
