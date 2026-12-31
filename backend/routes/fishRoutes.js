import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import {
  getAllFish,
  getFishById,
  createFish,
  updateFish,
  deleteFish,
} from "../controllers/fishController.js";

import { protectAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.get("/", getAllFish);
router.get("/:id", getFishById);

// Admin-only routes
// Create fish with image
router.post(
  "/",
  protectAdmin,
  upload.single("image"),
  createFish
);

// Update fish with image
router.put(
  "/:id",
  protectAdmin,
  upload.single("image"),
  updateFish
);
router.delete("/:id", protectAdmin, deleteFish);

export default router;