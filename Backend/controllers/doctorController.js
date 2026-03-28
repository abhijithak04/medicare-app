
import User from "../models/User.js";

export const getDoctors = async (req, res) => {
  try {
    const { specialization } = req.query;
    const filter = { role: "doctor" };
    if (specialization) {
      filter.specialization = new RegExp(specialization, "i");
    }
    const doctors = await User.find(filter).select("-password");
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getDoctorById = async (req, res) => {
  try {
    const doctor = await User.findById(req.params.id).select("-password");
    if (!doctor) return res.status(404).json({ error: "Doctor not found" });
    res.json(doctor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateAvailability = async (req, res) => {
  try {
    const { availability } = req.body;
    const doctor = await User.findByIdAndUpdate(
      req.user.id,
      { availability },
      { new: true }
    ).select("-password");
    res.json(doctor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};