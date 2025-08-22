import React from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const nav = useNavigate();

  const pageStyle = {
    height: "100vh",
    width: "100%",
    backgroundImage: "url('/src/assets/background.jpg.jpeg')", // ✅ put your image in public/images/background.jpg
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  };

  const cardStyle = {
    background: "rgba(0,0,0,0.6)",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0px 4px 15px rgba(0,0,0,0.5)",
    textAlign: "center",
    color: "white",
    minWidth: "300px",
  };

  const buttonStyle = {
    margin: "10px",
    padding: "12px 24px",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
    width: "100%",
  };

return (
  <div style={pageStyle}>
    <div style={cardStyle}>
      {/* Centered Logo */}
      <img
        src="/src/assets/logo.jpg.jpeg" // ✅ place your logo inside public/logo.jpg
        alt="Rehabify Logo"
        style={{
          width: "100px",
          borderRadius: "50%",
          display: "block",       // ✅ makes it a block element
          margin: "0 auto 15px",  // ✅ centers horizontally
        }}
      />
      <h1 style={{ marginBottom: "20px", textAlign: "center" }}>REHABIFY</h1>


        {/* Patient Login */}
        <button
          style={{ ...buttonStyle, backgroundColor: "#f72585", color: "#fff" }}
          onClick={() => nav("/patient")} // ✅ navigate to patient dashboard
        >
          Patient Login
        </button>

        {/* Therapist Login */}
        <button
          style={{ ...buttonStyle, backgroundColor: "#4361ee", color: "#fff" }}
          onClick={() => nav("/therapist")} // ✅ navigate to therapist dashboard
        >
          Therapist Login
        </button>

       
      </div>
    </div>
  );
};

export default Login;
