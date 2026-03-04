import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./CreateProfile.css";

export default function CreateProfile() {

  const navigate = useNavigate();

  const [profileData, setProfileData] = useState({
    contactNumber: "",
    gender: "",
    city: "",
    state: "",
    country: "",
    qualification: "",
    skills: "",
    experience: "",
    linkedin: ""
  });

  const handleChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const userId = localStorage.getItem("userId");

    if (!userId) {
      alert("User not found. Please register again.");
      return;
    }

    console.log("UserId from localStorage:", localStorage.getItem("userId"));

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/create-profile",
        {
          userId,
          ...profileData
        }
      );

      alert(res.data.message);
      navigate("/dashboard");

    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Profile Creation Failed");
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>Create Your Profile</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="contactNumber"
            placeholder="Contact Number"
            maxLength={10}
            onChange={handleChange}
            required
          />

          <select name="gender" onChange={handleChange} required>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          <input type="text" name="city" placeholder="City" onChange={handleChange} required />
          <input type="text" name="state" placeholder="State" onChange={handleChange} required />
          <input type="text" name="country" placeholder="Country" onChange={handleChange} required />

          <select name="qualification" onChange={handleChange} required>
            <option value="">Select Qualification</option>
            <option value="BCA">BCA - Bachelor of Computer Applications</option>
            <option value="MCA">MCA - Master of Computer Applications</option>
            <option value="B.Tech">B.Tech - Bachelor of Technology</option>
            <option value="M.Tech">M.Tech - Master of Technology</option>
          </select>

          <input type="text" name="experience" placeholder="Experience" onChange={handleChange} />
          <input type="text" name="skills" placeholder="Skills (comma separated)" onChange={handleChange} required />
          <input type="url" name="linkedin" placeholder="LinkedIn URL" onChange={handleChange} />

          <button type="submit">Save Profile</button>

        </form>
      </div>
    </div>
  );
}