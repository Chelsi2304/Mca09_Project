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
  const [showOTPBox, setShowOTPBox] = useState(false);
  const [otp, setOtp] = useState("");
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
      newErrors.fullName = "Full Name is required";

    if (!formData.email.includes("@"))
      newErrors.email = "Valid Email required";

    if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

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

  // ================= REGISTER (SEND OTP) =================
  const handleRegister = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        formData
      );

      alert(res.data.message);

      setUserId(res.data.userId);
      setShowOTPBox(true);

    } catch (error) {
      alert(error.response?.data?.message || "Registration Failed");
    }
  };

  // ================= VERIFY OTP =================
  const handleVerifyOTP = async () => {
    if (otp.length !== 6) {
      alert("Enter valid 6-digit OTP");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/api/auth/verify-otp",
        {
          userId,
          otp,
          role: formData.role
        }
      );

      alert("OTP Verified Successfully");

      // Store for Create Profile page
      localStorage.setItem("userId", userId);
      localStorage.setItem("role", formData.role);

      navigate("/create-profile");

    } catch (error) {
      alert(error.response?.data?.message || "Invalid OTP");
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2>Create Account</h2>

        {!showOTPBox ? (
          <form onSubmit={handleRegister}>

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
              {errors.dateOfBirth && <p className="error">{errors.dateOfBirth}</p>}
            </div>

            <div className="input-group">
              <select name="role" value={formData.role} onChange={handleChange}>
                <option value="Student">Student</option>
                <option value="Job Seeker">Job Seeker</option>
              </select>
            </div>

            {/* STUDENT FIELDS */}
            {formData.role === "Student" && (
              <>
                <div className="input-group">
                  <input
                    type="text"
                    name="collegeName"
                    placeholder="College Name"
                    onChange={handleChange}
                  />
                  {errors.collegeName && <p className="error">{errors.collegeName}</p>}
                </div>

                <div className="input-group">
                  <input
                    type="text"
                    name="studentID"
                    placeholder="Student ID"
                    onChange={handleChange}
                  />
                  {errors.studentID && <p className="error">{errors.studentID}</p>}
                </div>
              </>
            )}

            {/* JOB SEEKER FIELD */}
            {formData.role === "Job Seeker" && (
              <div className="input-group">
                <select name="workStatus" onChange={handleChange}>
                  <option value="">Select Work Status</option>
                  <option value="Fresher">Fresher</option>
                  <option value="Experienced">Experienced</option>
                </select>
                {errors.workStatus && <p className="error">{errors.workStatus}</p>}
              </div>
            )}

            <button type="submit" className="register-btn">
              Register
            </button>
          </form>

        ) : (
          <div className="otp-box">
            <h3>Enter OTP</h3>
            <input
              type="text"
              placeholder="Enter 6-digit OTP"
              maxLength={6}
              onChange={(e) => setOtp(e.target.value)}
            />
            <button onClick={handleVerifyOTP}>
              Verify OTP
            </button>
          </div>
        )}

      </div>
    </div>
  );
}