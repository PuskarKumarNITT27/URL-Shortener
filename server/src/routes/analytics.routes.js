import express from "express";

import { protect } from "../middleware/auth.middleware.js";

import {
  getAnalyticsSummary,
  getClicksByDate,
  getRecentActivity,
  getUrlAnalytics,
} from "../controllers/analytics.controller.js";

const router = express.Router();

router.get(
  "/summary",
  protect,
  getAnalyticsSummary
);

router.get(
  "/clicks",
  protect,
  getClicksByDate
);

router.get(
  "/recent",
  protect,
  getRecentActivity
);

router.get("/url/:id", protect, getUrlAnalytics);

export default router;