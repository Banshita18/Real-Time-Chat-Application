import { Router } from "express";
import userController  from "../controllers/userController.js"
import isAuthenticated from "../middleware/isAuthenticated.js";
const router = Router();

router.post('/register', userController.register);
router.post("/login", userController.login);
router.get("/logout", userController.logout);
router.get('/getotherusers', isAuthenticated, userController.getOtherUsers);

export default router;