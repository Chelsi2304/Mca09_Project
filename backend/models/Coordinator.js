const mongoose = require("mongoose");

const coordinatorSchema = new mongoose.Schema({
  fullName: String,
  email: { type: String, unique: true },
  password: String,
  college: String
}, { timestamps: true });

module.exports = mongoose.model("Coordinator", coordinatorSchema);
