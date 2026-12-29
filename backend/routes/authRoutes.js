import express from "express";

import {
  adminLogin,
  adminLogout,
  getAdminProfile,
} from "../controllers/authController.js";

import { protectAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public login
router.post("/login", adminLogin);

// Protected routes
router.get("/me", protectAdmin, getAdminProfile);
router.post("/logout", protectAdmin, adminLogout);

export default router;