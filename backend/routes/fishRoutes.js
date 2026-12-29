import express from "express";

import {
  getAllFish,
  getFishById,
  createFish,
  updateFish,
  deleteFish,
} from "../controllers/fishController.js";

const router = express.Router();

// Public routes
router.get("/", getAllFish);
router.get("/:id", getFishById);

// Admin routes will be registered after authentication middleware.
export default router;