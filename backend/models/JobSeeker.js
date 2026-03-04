const mongoose = require("mongoose");

const jobSeekerSchema = new mongoose.Schema({

  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  dateOfBirth: { type: Date, required: true },
  workStatus: { type: String, required: true },

  // OTP fields
  otp: { type: String },
  isVerified: { type: Boolean, default: false },

  // Profile fields
  contactNumber: { type: String },
  gender: { type: String },
  city: { type: String },
  state: { type: String },
  country: { type: String },
  qualification: { type: String },
  skills: { type: String },
  experience: { type: String },
  linkedin: { type: String }

}, { timestamps: true });

module.exports = mongoose.model("JobSeeker", jobSeekerSchema);