import express from "express";
import UserController from "../controller/controller.js";

const router = express.Router();

router.get('/user', UserController.showUsers);
router.get('/history/:userId', UserController.getHistory);
router.post('/register', UserController.register);
router.post('/login', UserController.login);
router.post('/chat', UserController.sendMessage);

export default router;