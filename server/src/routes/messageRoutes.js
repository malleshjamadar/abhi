import { Router } from "express";
import {
  createConversation,
  listConversations,
  listMessages,
  sendMessage
} from "../controllers/messageController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/conversations", requireAuth, listConversations);
router.post("/conversations", requireAuth, createConversation);
router.get("/conversations/:conversationId/messages", requireAuth, listMessages);
router.post("/conversations/:conversationId/messages", requireAuth, sendMessage);

export default router;
