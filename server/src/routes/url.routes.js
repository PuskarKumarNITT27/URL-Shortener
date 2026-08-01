import express from "express";

import { createShortUrl ,getUserUrls ,deleteUrl , updateUrl} from "../controllers/url.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", protect, createShortUrl);
router.get("/", protect, getUserUrls);
router.delete("/:id", protect, deleteUrl);
router.patch("/:id", protect, updateUrl);

export default router;