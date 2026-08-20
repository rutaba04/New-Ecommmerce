import { useEffect, useState } from "react";

function Profile() {
  const [user, setUser] = useState({
    name: "Rutaba",
    email: "rutaba@gmail.com",
  });

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser && savedUser.email) {
      setUser(savedUser);
    }
  }, []);

  const handleLogout = () => {
    alert("Logged out successfully!");
  };

  const getInitial = (name) => {
    return name ? name.charAt(0).toUpperCase() : "U";
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#F7F4EF", // Warm Linen Background
        padding: "20px",
        fontFamily: "'Helvetica Neue', Arial, sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "#FFFFFF",
          padding: "45px 35px",
          borderRadius: "8px",
          boxShadow: "0 10px 30px rgba(44, 34, 30, 0.06)",
          width: "100%",
          maxWidth: "400px",
          border: "1px solid #EAE3D9", // Subtle Bronze Border
          textAlign: "center",
        }}
      >
        {/* Profile Avatar & Header */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              width: "80px",
              height: "80px",
              backgroundColor: "#2C221E", // Deep Bronze Circle
              color: "#B89778", // Warm Gold Initial
              borderRadius: "50%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "2rem",
              fontWeight: "300",
              margin: "0 auto 16px auto",
              boxShadow: "0 6px 16px rgba(44, 34, 30, 0.12)",
              border: "2px solid #EAE3D9",
            }}
          >
            {getInitial(user.name)}
          </div>

          <span
            style={{
              textTransform: "uppercase",
              letterSpacing: "3px",
              fontSize: "10px",
              color: "#B89778",
              fontWeight: "600",
              display: "block",
              marginBottom: "6px",
            }}
          >
            VIP Member
          </span>

          <h2
            style={{
              margin: "0 0 10px 0",
              fontSize: "1.7rem",
              color: "#2C221E",
              letterSpacing: "2px",
              fontWeight: "400",
              textTransform: "uppercase",
            }}
          >
            My Profile
          </h2>

          <div
            style={{
              width: "35px",
              height: "2px",
              backgroundColor: "#B89778",
              margin: "0 auto",
            }}
          ></div>
        </div>

        {/* Info Card */}
        <div
          style={{
            backgroundColor: "#FAF8F5",
            borderRadius: "6px",
            padding: "22px 20px",
            textAlign: "left",
            marginBottom: "28px",
            border: "1px solid #E3DCD3",
          }}
        >
          <div style={{ marginBottom: "16px" }}>
            <span style={labelStyle}>Full Name</span>
            <p style={valueStyle}>{user.name}</p>
          </div>

          <hr style={{ border: "none", borderTop: "1px solid #EAE3D9", margin: "14px 0" }} />

          <div>
            <span style={labelStyle}>Email Address</span>
            <p style={valueStyle}>{user.email}</p>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          style={{
            width: "100%",
            padding: "13px",
            backgroundColor: "#2C221E",
            color: "#F7F4EF",
            border: "none",
            borderRadius: "3px",
            fontSize: "0.85rem",
            fontWeight: "600",
            letterSpacing: "2px",
            cursor: "pointer",
            textTransform: "uppercase",
            transition: "opacity 0.2s ease",
          }}
        >
          Log Out
        </button>
      </div>
    </div>
  );
}

const labelStyle = {
  display: "block",
  fontSize: "0.72rem",
  color: "#8C7A6B",
  textTransform: "uppercase",
  letterSpacing: "1px",
  fontWeight: "600",
  marginBottom: "4px",
};

const valueStyle = {
  margin: 0,
  fontSize: "1.05rem",
  color: "#2C221E",
  fontWeight: "500",
};

export default Profile;