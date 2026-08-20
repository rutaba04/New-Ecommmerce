import { useState } from "react";

function Register() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleRegister = (e) => {
    e.preventDefault();

    if (!user.name || !user.email || !user.password) {
      alert("Please fill in all fields!");
      return;
    }

    localStorage.setItem("user", JSON.stringify(user));
    alert("Account Created Successfully! Welcome to Luxury Parfums.");

    setUser({ name: "", email: "", password: "" });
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
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <span
            style={{
              textTransform: "uppercase",
              letterSpacing: "3px",
              fontSize: "11px",
              color: "#B89778", // Warm Gold Subtitle
              fontWeight: "600",
              display: "block",
              marginBottom: "8px",
            }}
          >
            Exclusive Access
          </span>
          <h2
            style={{
              margin: "0 0 10px 0",
              fontSize: "1.7rem",
              color: "#2C221E", // Deep Bronze Text
              letterSpacing: "2px",
              fontWeight: "400",
              textTransform: "uppercase",
            }}
          >
            Create Account
          </h2>
          <div
            style={{
              width: "35px",
              height: "2px",
              backgroundColor: "#B89778",
              margin: "0 auto 12px auto",
            }}
          ></div>
          <p style={{ margin: 0, color: "#8C7A6B", fontSize: "0.85rem", lineHeight: "1.5" }}>
            Join us to experience artisanal luxury fragrances.
          </p>
        </div>

        <form onSubmit={handleRegister}>
          <div style={{ marginBottom: "20px" }}>
            <label style={labelStyle}>Full Name</label>
            <input
              type="text"
              placeholder="e.g. Rutaba"
              value={user.name}
              onChange={(e) => setUser({ ...user, name: e.target.value })}
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={labelStyle}>Email Address</label>
            <input
              type="email"
              placeholder="e.g. rutaba@example.com"
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: "28px" }}>
            <label style={labelStyle}>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={user.password}
              onChange={(e) => setUser({ ...user, password: e.target.value })}
              style={inputStyle}
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "13px",
              backgroundColor: "#2C221E", // Deep Espresso / Bronze Button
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
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

const labelStyle = {
  display: "block",
  marginBottom: "7px",
  fontSize: "0.75rem",
  fontWeight: "600",
  color: "#2C221E",
  textTransform: "uppercase",
  letterSpacing: "1px",
};

const inputStyle = {
  width: "100%",
  padding: "12px 14px",
  borderRadius: "4px",
  border: "1px solid #E3DCD3",
  backgroundColor: "#FAF8F5",
  fontSize: "0.9rem",
  color: "#2C221E",
  outline: "none",
  boxSizing: "border-box",
};

export default Register;