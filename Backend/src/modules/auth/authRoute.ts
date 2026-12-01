import express from "express";
import { createUser, getAllUsers, updateUser } from "./authController";
const router = express.Router();

router.post('/createUser', createUser);
router.get('/getAllUsers', getAllUsers);
router.put('/updateUser/:email', updateUser);

export default router;