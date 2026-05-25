import express from "express";
import UserController from "../controller/controller.js";

const router = express.Router();

router.get('/user', UserController.showUsers);

export default router;