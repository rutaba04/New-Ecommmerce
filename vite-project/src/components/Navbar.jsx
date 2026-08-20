import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{padding:"15px",background:"#222"}}>
      <Link to="/" style={{color:"white",margin:"10px"}}>Home</Link>
      <Link to="/register" style={{color:"white",margin:"10px"}}>Register</Link>
      <Link to="/login" style={{color:"white",margin:"10px"}}>Login</Link>
      <Link to="/profile" style={{color:"white",margin:"10px"}}>Profile</Link>
      <Link to="/cart" style={{color:"white",margin:"10px"}}>Cart</Link>
      <Link to="/admin" style={{color:"white",margin:"10px"}}>Admin</Link>
    </nav>
  );
}

export default Navbar;