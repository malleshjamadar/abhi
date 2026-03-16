import { Router } from "express";
import { searchExplore, trendingPosts } from "../controllers/exploreController.js";

const router = Router();

router.get("/search", searchExplore);
router.get("/trending", trendingPosts);

export default router;
