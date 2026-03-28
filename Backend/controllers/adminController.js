
import User from "../models/User.js";
import Appointment from "../models/Appointment.js";

export const getDashboard = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalDoctors = await User.countDocuments({ role: "doctor" });
    const totalPatients = await User.countDocuments({ role: "patient" });
    const totalHospitals = await User.countDocuments({ role: "hospital" });
    const totalAppointments = await Appointment.countDocuments();
    res.json({
      users: totalUsers,
      doctors: totalDoctors,
      patients: totalPatients,
      hospitals: totalHospitals,
      appointments: totalAppointments,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};