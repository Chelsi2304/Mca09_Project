const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");

// Save Contact Message
router.post("/", async (req, res) => {
  try {
    const { fullName, email, subject, message } = req.body;

    const newMessage = new Contact({
      fullName,
      email,
      subject,
      message
    });

    await newMessage.save();

    res.status(201).json({
      message: "Message sent successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error"
    });
  }
});

module.exports = router;