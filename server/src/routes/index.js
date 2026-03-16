import { Router } from "express";
import authRoutes from "./authRoutes.js";
import exploreRoutes from "./exploreRoutes.js";
import feedRoutes from "./feedRoutes.js";
import messageRoutes from "./messageRoutes.js";
import notificationRoutes from "./notificationRoutes.js";
import postRoutes from "./postRoutes.js";
import profileRoutes from "./profileRoutes.js";
import storyRoutes from "./storyRoutes.js";

const router = Router();

router.use("/auth", authRoutes);
router.use("/profiles", profileRoutes);
router.use("/posts", postRoutes);
router.use("/feed", feedRoutes);
router.use("/stories", storyRoutes);
router.use("/messages", messageRoutes);
router.use("/explore", exploreRoutes);
router.use("/notifications", notificationRoutes);

export default router;
