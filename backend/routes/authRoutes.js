import express from "express";

import {
  adminLogin,
  getAdminProfile,
  adminLogout,
  registerAdmin,
  refreshAdminToken,
} from "../controllers/authController.js";

import { protectAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/login", adminLogin);
router.post("/refresh", refreshAdminToken);
router.get("/me", protectAdmin, getAdminProfile);
router.post("/logout", adminLogout);
router.post("/register", registerAdmin);

export default router;