import express from "express";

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
router.post("/", protectAdmin, createFish);
router.put("/:id", protectAdmin, updateFish);
router.delete("/:id", protectAdmin, deleteFish);

export default router;