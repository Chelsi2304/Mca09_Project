import React from 'react';

export default function Dashboard() {
  // --- CSS Animations and Styles ---
  const styles = {
    container: {
      padding: "40px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "space-between",
      height: "85vh", // Makes room for the button at the bottom
      textAlign: "center",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      position: "relative",
      overflow: "hidden", // Keeps celebration inside the screen
    },
    welcomeBox: {
      marginTop: "50px",
      animation: "fadeIn 1.5s ease-in",
    },
    successMsg: {
      color: "#28a745",
      fontSize: "1.5rem",
      fontWeight: "bold",
      backgroundColor: "#eafff0",
      padding: "10px 20px",
      borderRadius: "50px",
      display: "inline-block",
    },
    button: {
      marginBottom: "20px",
      padding: "15px 30px",
      backgroundColor: "#007bff",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      boxShadow: "0 4px 15px rgba(0, 123, 255, 0.3)",
      transition: "transform 0.2s",
    },
    link: {
      color: "white",
      textDecoration: "none",
      fontSize: "1.1rem",
      fontWeight: "bold",
    },
    // Floating Celebration Circles
    confetti: (delay, left, color) => ({
      position: "absolute",
      bottom: "-20px",
      left: left,
      width: "15px",
      height: "15px",
      backgroundColor: color,
      borderRadius: "50%",
      opacity: 0.7,
      animation: `floatUp 3s ease-out ${delay}s infinite`,
    })
  };

  return (
    <div style={styles.container}>
      {/* CSS Keyframes injected via a style tag */}
      <style>
        {`
          @keyframes floatUp {
            0% { transform: translateY(0) rotate(0deg); opacity: 1; }
            100% { transform: translateY(-100vh) rotate(720deg); opacity: 0; }
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.9); }
            to { opacity: 1; transform: scale(1); }
          }
        `}
      </style>

      {/* Celebration Elements */}
      <div style={styles.confetti(0, "10%", "#ff0000")}></div>
      <div style={styles.confetti(0.5, "30%", "#ffdb00")}></div>
      <div style={styles.confetti(1, "50%", "#00ff00")}></div>
      <div style={styles.confetti(1.5, "70%", "#007bff")}></div>
      <div style={styles.confetti(2, "90%", "#ff00ff")}></div>

      <div style={styles.welcomeBox}>
        <h1 style={{ fontSize: "2.5rem", color: "#333" }}> Welcome to our Job Portal</h1>
        <div style={styles.successMsg}>Login Successful!</div>
      </div>

      <button 
        style={styles.button}
        onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
        onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
      >
        <a href="/create-profile" style={styles.link}>Create Your Profile</a>
      </button>
    </div>
  );
}