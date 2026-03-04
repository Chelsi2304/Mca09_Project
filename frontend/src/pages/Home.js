import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">

      {/* HEADER */}
      <header className="header">
        <div className="logo">
          <span>JobPortal</span>
        </div>

        <ul className="nav-links">
          <li onClick={() => navigate("/")}>Home</li>
          <li>About Us</li>
          <li onClick={() => navigate("/contact")}>Contact Us</li>
          <li>
            <button
              className="login-btn"
              onClick={() => navigate("/login")}
            >
              Login
            </button>
          </li>
        </ul>
      </header>

      {/* HERO SECTION */}
      <section className="hero">
        <h1>Find Your Dream Job Today</h1>
        <p>Connecting Students, Job Seekers & Recruiters</p>

        <button
          className="get-started"
          onClick={() => navigate("/login")}
        >
          Get Started
        </button>
      </section>

      {/* SCROLLING COMPANY LOGOS */}
      <section className="companies">
        <div className="scroll-container">
          <img src="/images/google.png" alt="Google" />
          <img src="/images/amazon.png" alt="Amazon" />
          <img src="/images/microsoft.jpg" alt="Microsoft" />
          <img src="/images/tcs.png" alt="TCS" />
          <img src="/images/infosys.png" alt="Infosys" />

          {/* Duplicate logos for smooth infinite scroll */}
          <img src="/images/google.jpg" alt="Google" />
          <img src="/images/amazon.png" alt="Amazon" />
          <img src="/images/microsoft.jpg" alt="Microsoft" />
          <img src="/images/tcs.png" alt="TCS" />
          <img src="/images/infosys.png" alt="Infosys" />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        © 2026 JobPortal. All Rights Reserved.
      </footer>

    </div>
  );
}

export default Home;