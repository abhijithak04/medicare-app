// models/User.js
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String },
  role: { type: String, enum: ["patient","doctor","hospital","admin"], default: "patient" },
  gender: String,
  dob: Date,
  address: String,
  // Patient
  insuranceProvider: String,
  medicalHistory: [String],
  // Doctor
  specialization: String,
  experience: { type: Number, default: 0 },
  qualifications: String,
  consultationFee: Number,
  availability: {
    days: [String],
    time: String
  },
  profileImage: String,
  // Hospital
  hospitalName: String,
  hospitalAddress: String,
  hospitalLicense: String,
  departments: [String],
}, { timestamps: true });

export default mongoose.model("User", userSchema);