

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
          maxWidth: "420px",
          border: "1px solid #eaeaea",
          textAlign: "center",
        }}
      >
       
        <div style={{ marginBottom: "24px" }}>
          <div
            style={{
              width: "80px",
              height: "80px",
              backgroundColor: "#111",
              color: "#d4af37", 
              borderRadius: "50%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "2rem",
              fontWeight: "bold",
              margin: "0 auto 16px auto",
              boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
            }}
          >
            {getInitial(user.name)}
          </div>
          <h2
            style={{
              margin: "0 0 6px 0",
              fontSize: "1.6rem",
              color: "#111",
              letterSpacing: "0.5px",
            }}
          >
            My Profile
          </h2>
          <span
            style={{
              fontSize: "0.75rem",
              backgroundColor: "#f0f0f0",
              color: "#555",
              padding: "4px 12px",
              borderRadius: "20px",
              textTransform: "uppercase",
              letterSpacing: "1px",
              fontWeight: "600",
            }}
          >
            VIP Member
          </span>
        </div>

       
        <div
          style={{
            backgroundColor: "#fafafa",
            borderRadius: "8px",
            padding: "20px",
            textAlign: "left",
            marginBottom: "25px",
            border: "1px solid #eee",
          }}
        >
          
          <div style={{ marginBottom: "16px" }}>
            <span
              style={{
                display: "block",
                fontSize: "0.75rem",
                color: "#888",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
                fontWeight: "600",
                marginBottom: "4px",
              }}
            >
              Full Name
            </span>
            <p
              style={{
                margin: 0,
                fontSize: "1.05rem",
                color: "#222",
                fontWeight: "600",
              }}
            >
              {user.name}
            </p>
          </div>

          <hr style={{ border: "none", borderTop: "1px solid #eee", margin: "12px 0" }} />

          <div>
            <span
              style={{
                display: "block",
                fontSize: "0.75rem",
                color: "#888",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
                fontWeight: "600",
                marginBottom: "4px",
              }}
            >
              Email Address
            </span>
            <p
              style={{
                margin: 0,
                fontSize: "1.05rem",
                color: "#222",
                fontWeight: "500",
              }}
            >
              {user.email}
            </p>
          </div>
        </div>

       
        <button
          onClick={handleLogout}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#111",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            fontSize: "0.9rem",
            fontWeight: "600",
            letterSpacing: "1px",
            cursor: "pointer",
            textTransform: "uppercase",
            transition: "background-color 0.2s",
          }}
        >
          Log Out
        </button>
      </div>
    </div>
  );
}

export default Profile;