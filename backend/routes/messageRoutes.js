import { Router } from "express";
import messageController from "../controllers/messageController.js";
import isAuthenticated from "../middleware/isAuthenticated.js";
const router = Router();

router.post("/send/:id", isAuthenticated, messageController.sendMessage);
router.get("/get/:id", isAuthenticated, messageController.getMessage);

export default router;