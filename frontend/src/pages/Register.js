import { useState } from "react";
import axios from "axios";
import "./Register.css";
import { useNavigate } from "react-router-dom";

export default function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    dateOfBirth: "",
    role: "Student",
    collegeName: "",
    studentID: "",
    workStatus: ""
  });

  const [errors, setErrors] = useState({});
  const [otpSent, setOtpSent] = useState(false);
  const [enteredOTP, setEnteredOTP] = useState("");
  const [userId, setUserId] = useState("");

  // ================= HANDLE CHANGE =================
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // ================= VALIDATION =================
  const validate = () => {
    let newErrors = {};

    if (!formData.fullName.trim())
      newErrors.fullName = "Full Name required";

    if (!formData.email.includes("@"))
      newErrors.email = "Valid Email required";

    if (formData.password.length < 6)
      newErrors.password = "Minimum 6 characters required";

    if (!formData.dateOfBirth)
      newErrors.dateOfBirth = "Date of Birth required";

    if (formData.role === "Student") {
      if (!formData.collegeName.trim())
        newErrors.collegeName = "College Name required";

      if (!formData.studentID.trim())
        newErrors.studentID = "Student ID required";
    }

    if (formData.role === "Job Seeker" && !formData.workStatus)
      newErrors.workStatus = "Work Status required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ================= SEND OTP (REGISTER USER) =================
  const sendOTP = async () => {

    if (!validate()) return;

    try {

      const dataToSend = { ...formData };

      if (formData.role === "Student") {
        delete dataToSend.workStatus;
      } else {
        delete dataToSend.collegeName;
        delete dataToSend.studentID;
      }

      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        dataToSend
      );

      alert("OTP sent! Check backend console.");

      setUserId(res.data.userId);
      setOtpSent(true);

    } catch (error) {
      alert(error.response?.data?.message || "Registration Failed");
    }
  };

  // ================= VERIFY OTP =================
  const verifyOTP = async () => {

    if (!enteredOTP) {
      alert("Enter OTP");
      return;
    }

    try {

      await axios.post(
        "http://localhost:5000/api/auth/verify-otp",
        {
          userId: userId,
          otp: enteredOTP,
          role: formData.role
        }
      );

      // Store in localStorage
      localStorage.setItem("userId", userId);
      localStorage.setItem("role", formData.role);

      alert("Registration Successful!");

      navigate("/create-profile");

    } catch (error) {
      alert(error.response?.data?.message || "OTP Verification Failed");
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2>Create Account</h2>

        <div className="input-group">
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            onChange={handleChange}
          />
          {errors.fullName && <p className="error">{errors.fullName}</p>}
        </div>

        <div className="input-group">
          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
          />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>

        <div className="input-group">
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
          />
          {errors.password && <p className="error">{errors.password}</p>}
        </div>

        <div className="input-group">
          <input
            type="date"
            name="dateOfBirth"
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
          >
            <option value="Student">Student</option>
            <option value="Job Seeker">Job Seeker</option>
          </select>
        </div>

        {formData.role === "Student" && (
          <>
            <input
              type="text"
              name="collegeName"
              placeholder="College Name"
              onChange={handleChange}
            />
            <input
              type="text"
              name="studentID"
              placeholder="Student ID"
              onChange={handleChange}
            />
          </>
        )}

        {formData.role === "Job Seeker" && (
          <select name="workStatus" onChange={handleChange}>
            <option value="">Select Work Status</option>
            <option value="Fresher">Fresher</option>
            <option value="Experienced">Experienced</option>
          </select>
        )}

        {!otpSent ? (
          <button onClick={sendOTP} className="register-btn">
            Send OTP
          </button>
        ) : (
          <>
            <input
              type="text"
              placeholder="Enter OTP"
              value={enteredOTP}
              onChange={(e) => setEnteredOTP(e.target.value)}
            />
            <button onClick={verifyOTP} className="register-btn">
              Verify OTP & Register
            </button>
          </>
        )}

      </div>
    </div>
  );
}