import express from "express";

import {
  adminLogin,
  getAdminProfile,
  adminLogout,
  registerAdmin,
} from "../controllers/authController.js";

import { protectAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/login", adminLogin);
router.get("/me", protectAdmin, getAdminProfile);
router.post("/logout", protectAdmin, adminLogout);

// Admin registration using secret key
router.post("/register", registerAdmin);

export default router;