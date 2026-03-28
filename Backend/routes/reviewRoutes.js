// routes/reviewRoutes.js
import express from "express";
import { addReview, getDoctorReviews } from "../controllers/reviewController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", verifyToken, addReview);
router.get("/doctor/:id", getDoctorReviews);

export default router;