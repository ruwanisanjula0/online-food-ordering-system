import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    if (!username || !password) {
      alert("Please fill all fields ❌");
      return;
    }

    // ✅ fake login (backend නැතුව test version)
    if (username === "admin" && password === "1234") {
      localStorage.setItem("token", "demo-token-123");
      alert("Login Success ✔");
      navigate("/");
    } else {
      alert("Invalid username or password ❌");
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "0 auto" }}>
      <h1>🔐 Login</h1>

      <input
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{ display: "block", margin: "10px 0", padding: "10px", width: "100%" }}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ display: "block", margin: "10px 0", padding: "10px", width: "100%" }}
      />

      <button
        onClick={handleLogin}
        style={{
          background: "black",
          color: "white",
          padding: "10px",
          width: "100%",
        }}
      >
        Login
      </button>
    </div>
  );
}

export default Login;