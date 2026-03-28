// routes/hospitalRoutes.js
import express from "express";
import { getHospitalById, getDoctorsByHospital } from "../controllers/hospitalController.js";

const router = express.Router();

router.get("/:id", getHospitalById);
router.get("/:id/doctors", getDoctorsByHospital);

export default router;