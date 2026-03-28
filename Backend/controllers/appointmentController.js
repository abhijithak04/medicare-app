
import Appointment from "../models/Appointment.js";

export const bookAppointment = async (req, res) => {
  try {
    const { doctorId, date, time, reason } = req.body;
    const appointment = new Appointment({
      patientId: req.user.id,
      doctorId,
      date,
      time,
      reason,
      status: "pending",
    });
    await appointment.save();
    res.json({ message: "Appointment booked successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const patientAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ patientId: req.params.id })
      .populate("doctorId", "name specialization profileImage")
      .populate("hospitalId", "name");
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const doctorAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ doctorId: req.params.id })
      .populate("patientId", "name phone")
      .populate("hospitalId", "name");
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: "cancelled" },
      { new: true }
    );
    res.json(appointment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const confirmAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: "confirmed" },
      { new: true }
    );
    res.json(appointment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};