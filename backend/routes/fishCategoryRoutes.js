
import express from "express";

import {
  getAllCategories,
  createCategory,
  deleteCategory,
} from "../controllers/fishCategoryController.js";

import { protectAdmin } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

// Public: Get all fish categories
router.get("/", getAllCategories);

// Admin only: Create category with image
router.post(
  "/",
  protectAdmin,
  upload.single("image"),
  createCategory
);

// Admin only: Delete category
router.delete("/:id", protectAdmin, deleteCategory);

export default router;
