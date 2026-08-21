import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.navbar}>
      <div style={styles.brand}>Perfume Store</div>
      <div style={styles.navLinks}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/register" style={styles.link}>Register</Link>
        <Link to="/login" style={styles.link}>Login</Link>
        <Link to="/profile" style={styles.link}>Profile</Link>
        <Link to="/cart" style={styles.link}>Cart</Link>
        <Link to="/admin" style={styles.adminLink}>Admin</Link>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    padding: "15px 20px",
    background: "#222",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap", // Mobile screen par extra links ko automatically next line me layega
    gap: "10px",
  },
  brand: {
    color: "#fff",
    fontSize: "1.2rem",
    fontWeight: "bold",
  },
  navLinks: {
    display: "flex",
    flexWrap: "wrap",
    gap: "15px",
    alignItems: "center",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "15px",
  },
  adminLink: {
    color: "#ffc107", // Yellow highlight so Admin is easy to find on mobile
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: "15px",
    border: "1px solid #ffc107",
    padding: "4px 8px",
    borderRadius: "4px",
  },
};

export default Navbar;