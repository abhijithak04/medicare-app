import mongoose from './User.js';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phonenumber: { type: Number, required: true },
  email: { type: String, required: true, unique: true },
  doB: { type: String },
  gender: { type: String },
  specialization: { type: String },
  insurence: { type: String },
  password: { type: String, required: true },
 
  address: { type: String },
  role: { 
    type: String, 
    enum: ['doctor', 'hospital', 'patient', 'admin'], 
    default: 'patient' 
  }
});

export default mongoose.model("User", userSchema);

