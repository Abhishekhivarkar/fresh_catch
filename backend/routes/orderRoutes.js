
import express from "express";
import { validateOrder } from "../controllers/orderController.js";

const router = express.Router();

// Public customer checkout verification
router.post("/validate", validateOrder);

export default router;
