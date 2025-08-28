import { Router } from "express";
import { getUserByEmail, registerUser } from "../controllers/usersControllers.js";
import { verifyCredentials, verifyToken } from "../middleware/verifyTokenMiddleware.js";
import { loginUser } from "../controllers/authController.js";

const router = Router();

router.get('/usuarios', verifyToken, getUserByEmail)
router.post('/usuarios', registerUser);
router.post('/login', verifyCredentials, loginUser)


export default router;
