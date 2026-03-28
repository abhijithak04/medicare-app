
import express from "express";
import { getDoctors, getDoctorById, updateAvailability } from "../controllers/doctorController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getDoctors);
router.get("/:id", getDoctorById);
router.put("/availability", verifyToken, updateAvailability);

export default router;