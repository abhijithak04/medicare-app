
import express from "express";
import { getDashboard, deleteUser } from "../controllers/adminController.js";
import { getStats, getAllUsers } from "../controllers/statsController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/dashboard", verifyToken, getDashboard);
router.get("/stats", verifyToken, getStats);
router.get("/users", verifyToken, getAllUsers);
router.delete("/user/:id", verifyToken, deleteUser);

export default router;