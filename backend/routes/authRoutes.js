const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");

const JobSeeker = require("../models/JobSeeker");
const Student = require("../models/Student");


// ================= REGISTER (SEND OTP) =================
router.post("/register", async (req, res) => {
  try {
    const {
      role,
      fullName,
      email,
      password,
      workStatus,
      dateOfBirth,
      collegeName,
      studentID
    } = req.body;

    if (!role || !fullName || !email || !password || !dateOfBirth) {
      return res.status(400).json({ message: "All required fields must be filled" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const generatedOTP = Math.floor(100000 + Math.random() * 900000).toString();

    // ================= JOB SEEKER =================
    if (role === "Job Seeker") {

      if (!workStatus) {
        return res.status(400).json({ message: "Work Status required" });
      }

      const existingUser = await JobSeeker.findOne({ email });
      if (existingUser)
        return res.status(400).json({ message: "Email already exists" });

      const newUser = new JobSeeker({
        fullName,
        email,
        password: hashedPassword,
        workStatus,
        dateOfBirth,
        otp: generatedOTP,
        isVerified: false
      });

      await newUser.save();

      console.log("OTP for Job Seeker:", generatedOTP);

      return res.status(201).json({
        message: "OTP sent successfully (Check backend console)",
        userId: newUser._id,
        role
      });
    }

    // ================= STUDENT =================
    if (role === "Student") {

      if (!collegeName || !studentID) {
        return res.status(400).json({
          message: "College Name and Student ID required"
        });
      }

      const existingStudent = await Student.findOne({
        $or: [{ email }, { studentID }]
      });

      if (existingStudent)
        return res.status(400).json({
          message: "Email or Student ID already exists"
        });

      const newStudent = new Student({
        fullName,
        email,
        password: hashedPassword,
        dateOfBirth,
        collegeName,
        studentID,
        otp: generatedOTP,
        isVerified: false
      });

      await newStudent.save();

      console.log("OTP for Student:", generatedOTP);

      return res.status(201).json({
        message: "OTP sent successfully (Check backend console)",
        userId: newStudent._id,
        role
      });
    }

    return res.status(400).json({ message: "Invalid Role" });

  } catch (error) {
    console.error("REGISTER ERROR:", error);
    res.status(500).json({ message: "Registration Failed" });
  }
});


// ================= VERIFY OTP =================
router.post("/verify-otp", async (req, res) => {
  try {
    const { userId, otp, role } = req.body;

    let user;

    if (role === "Job Seeker") {
      user = await JobSeeker.findById(userId);
    } else if (role === "Student") {
      user = await Student.findById(userId);
    }

    if (!user) return res.status(400).json({ message: "User not found" });

    if (user.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    user.isVerified = true;
    user.otp = null;

    await user.save();

    res.status(200).json({ message: "OTP Verified Successfully" });

  } catch (error) {
    console.error("OTP ERROR:", error);
    res.status(500).json({ message: "OTP Verification Failed" });
  }
});


// ================= LOGIN =================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    let user = await JobSeeker.findOne({ email });
    let role = "Job Seeker";

    if (!user) {
      user = await Student.findOne({ email });
      role = "Student";
    }

    if (!user) return res.status(400).json({ message: "Invalid Email" });

    if (!user.isVerified) {
      return res.status(400).json({
        message: "Please verify OTP before login"
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid Password" });

    res.status(200).json({
      message: "Login Successful",
      userId: user._id,
      role
    });

  } catch (error) {
    console.error("LOGIN ERROR:", error);
    res.status(500).json({ message: "Login Failed" });
  }
});


// ================= CREATE PROFILE =================
router.post("/create-profile", async (req, res) => {
  try {
    const { userId, ...profileData } = req.body;

    if (!userId)
      return res.status(400).json({ message: "User ID is required" });

    let user = await JobSeeker.findById(userId);
    if (!user) user = await Student.findById(userId);

    if (!user)
      return res.status(404).json({ message: "User not found" });

    Object.assign(user, profileData);

    await user.save();

    res.status(200).json({
      message: "Profile Updated Successfully"
    });

  } catch (error) {
    console.error("PROFILE ERROR:", error);
    res.status(500).json({ message: "Profile creation failed" });
  }
});


// ================= FORGOT PASSWORD =================
router.post("/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;

    let user = await JobSeeker.findOne({ email });
    if (!user) user = await Student.findOne({ email });

    if (!user)
      return res.status(404).json({ message: "User not found" });

    res.status(200).json({
      message: `Password reset link sent to ${email}`
    });

  } catch (err) {
    console.error("FORGOT PASSWORD ERROR:", err);
    res.status(500).json({ message: "Failed to send reset link" });
  }
});


// ================= GET PROFILE =================
router.get("/profile/:id", async (req, res) => {
  try {
    let user = await JobSeeker.findById(req.params.id);
    if (!user) user = await Student.findById(req.params.id);

    if (!user)
      return res.status(404).json({ message: "User not found" });

    res.status(200).json(user);

  } catch (error) {
    console.error("GET PROFILE ERROR:", error);
    res.status(500).json({ message: "Error fetching profile" });
  }
});

module.exports = router;