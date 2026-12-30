import express from "express";
import { getAllUsers,getMe,loginUser,logoutUser,register} from "./authController";
import { authMiddleware } from "../../middleware/authMiddleware";
import { isAdmin } from "./roles";
const router = express.Router();

router.get('/getAllUsers', authMiddleware, isAdmin, getAllUsers);
router.post('/getMe', getMe);
router.post('/register', register);
router.post('/login', loginUser);
router.post('/logout', logoutUser);

export default router;
