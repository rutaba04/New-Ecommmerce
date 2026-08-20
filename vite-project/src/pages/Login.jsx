import { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter both email and password!");
      return;
    }

    const user = JSON.parse(localStorage.getItem("user"));

    if (
      user &&
      user.email === email &&
      user.password === password
    ) {
      alert(`Welcome back, ${user.name || "Customer"}! Login Successful.`);
      
      setEmail("");
      setPassword("");
    } else {
      alert("Invalid Email or Password. Please try again.");
    }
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
            Welcome Back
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
            Member Login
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
            Sign in to access your luxury account & order history.
          </p>
        </div>

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: "20px" }}>
            <label style={labelStyle}>Email Address</label>
            <input
              type="email"
              placeholder="e.g. rutaba@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: "28px" }}>
            <label style={labelStyle}>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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
            Log In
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

export default Login;