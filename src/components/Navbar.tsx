import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const navigate = useNavigate();
  const theme = useTheme();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("cart");
    navigate("/login");
  };

  return (
    <div
      style={{
        padding: "12px 20px",
        background: "#222",
        color: "white",
        display: "flex",
        alignItems: "center",
        gap: "15px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
      }}
    >
      <Link to="/" style={{ color: "white" }}>
        Home
      </Link>

      <Link to="/cart" style={{ color: "white" }}>
        Cart
      </Link>

      <Link to="/orders" style={{ color: "white" }}>
        Orders
      </Link>

      <Link to="/dashboard" style={{ color: "white" }}>
        Dashboard
      </Link>

      <button
        onClick={theme.toggleTheme}
        style={{
          background: "#555",
          color: "white",
          border: "none",
          padding: "5px 10px",
          cursor: "pointer",
        }}
      >
        {theme.darkMode ? "☀ Light" : "🌙 Dark"}
      </button>

      <button
        onClick={logout}
        style={{
          marginLeft: "auto",
          background: "red",
          color: "white",
          border: "none",
          padding: "5px 10px",
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default Navbar;