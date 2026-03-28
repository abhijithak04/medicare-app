
import User from "../models/User.js";

export const getHospitalById = async (req, res) => {
  try {
    const hospital = await User.findById(req.params.id).select("-password");
    if (!hospital) return res.status(404).json({ error: "Hospital not found" });
    res.json(hospital);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getDoctorsByHospital = async (req, res) => {
  try {
    const doctors = await User.find({ role: "doctor", hospitalId: req.params.id }).select("-password");
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};