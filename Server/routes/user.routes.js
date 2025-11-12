import { Signup, Login, Logout, getUserDetails } from "../controllers/user.controller.js";
import verifyToken from "../middlewares/Auth.middleware.js";

import express from "express";
const router = express.Router();

router.post("/signup", Signup);
router.post("/login", Login);
router.get("/logout", Logout);
router.get("/userdetails", verifyToken, getUserDetails);

export default router