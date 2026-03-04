const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Import Routes
const authRoutes = require("./routes/authRoutes");
const contactRoutes = require("./routes/ContactRoutes");

const app = express();
const PORT = 5000; // Explicitly setting port 5000

// Middleware
app.use(cors());
app.use(express.json());

// Routes
// This matches your folder structure for authentication
app.use("/api/auth", authRoutes);
app.use("/api/contact", contactRoutes);

// MongoDB Connection
// Note: Options like useNewUrlParser are removed for Mongoose 6+ compatibility
mongoose.connect("mongodb://127.0.0.1:27017/jobportaldemo")
  .then(() => {
    console.log("MongoDB Connected successfully to 'jobportal' database");
  })
  .catch((err) => {
    console.error(" MongoDB Connection Error:");
    console.error(err.message);
  });

// Start Server
app.listen(PORT, () => {
  console.log(` Server is running on http://localhost:${PORT}`);
});