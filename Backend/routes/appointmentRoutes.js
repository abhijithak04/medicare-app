
import express from "express";
import { bookAppointment, patientAppointments, doctorAppointments, cancelAppointment, confirmAppointment } from "../controllers/appointmentController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", verifyToken, bookAppointment);
router.get("/patient/:id", verifyToken, patientAppointments);
router.get("/doctor/:id", verifyToken, doctorAppointments);
router.put("/cancel/:id", verifyToken, cancelAppointment);
router.put("/confirm/:id", verifyToken, confirmAppointment);

export default router;