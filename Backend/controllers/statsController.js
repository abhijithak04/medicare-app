
import User from "../models/User.js";
import Appointment from "../models/Appointment.js";

export const getStats = async (req, res) => {
  try {
    const doctors = await User.countDocuments({ role: "doctor" });
    const patients = await User.countDocuments({ role: "patient" });
    const hospitals = await User.countDocuments({ role: "hospital" });
    const appointments = await Appointment.countDocuments();
    res.json({ doctors, patients, hospitals, appointments });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};