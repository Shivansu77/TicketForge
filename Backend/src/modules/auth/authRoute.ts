import express from "express";
import { getAllUsers,getMe,loginUser,logoutUser,register} from "./authController";
const router = express.Router();

router.get('/getAllUsers', getAllUsers);
router.post('/getMe', getMe);
router.post('/register', register);
router.post('/login', loginUser);
router.post('/logout', logoutUser);

export default router;