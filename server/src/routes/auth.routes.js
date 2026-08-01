import express from "express";

import {
    getMe,
    login,
    logout,
    register,
} from "../controllers/auth.controller.js";

import { protect } from "../middleware/auth.middleware.js";
import { authLimiter } from "../middleware/rateLimit.middleware.js";

const router = express.Router();

router.post("/register", authLimiter, register);
router.post("/login", authLimiter, login);

router.get("/me", protect, getMe);
router.post("/logout", protect,logout);

export default router;