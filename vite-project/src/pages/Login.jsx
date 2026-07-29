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
        backgroundColor: "#f7f7f8",
        padding: "20px",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
     
      <div
        style={{
          backgroundColor: "#ffffff",
          padding: "40px",
          borderRadius: "12px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
          width: "100%",
          maxWidth: "400px",
          border: "1px solid #eaeaea",
        }}
      >
        
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <h2
            style={{
              margin: "0 0 8px 0",
              fontSize: "1.8rem",
              color: "#111",
              letterSpacing: "1px",
              textTransform: "uppercase",
            }}
          >
            Welcome Back
          </h2>
          <p style={{ margin: 0, color: "#777", fontSize: "0.9rem" }}>
            Sign in to access your luxury account & order history.
          </p>
        </div>

        <form onSubmit={handleLogin}>
         
          <div style={{ marginBottom: "18px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "6px",
                fontSize: "0.85rem",
                fontWeight: "600",
                color: "#333",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Email Address
            </label>
            <input
              type="email"
              placeholder="e.g. rutaba@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={inputStyle}
            />
          </div>

          
          <div style={{ marginBottom: "25px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "6px",
                fontSize: "0.85rem",
                fontWeight: "600",
                color: "#333",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Password
            </label>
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
              padding: "12px",
              backgroundColor: "#111",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              fontSize: "0.95rem",
              fontWeight: "600",
              letterSpacing: "1px",
              cursor: "pointer",
              textTransform: "uppercase",
              transition: "background-color 0.2s",
            }}
          >
            Log In
          </button>
        </form>
      </div>
    </div>
  );
}


const inputStyle = {
  width: "100%",
  padding: "12px 14px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "0.95rem",
  outline: "none",
  boxSizing: "border-box",
};

export default Login;