
import express from "express";

import {
  getSettings,
  updateSettings,
} from "../controllers/settingsController.js";

import { protectAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public route - anyone can read shop settings
router.get("/", getSettings);

// Admin-only route - only authenticated admin can update
router.put("/", protectAdmin, updateSettings);

export default router;
