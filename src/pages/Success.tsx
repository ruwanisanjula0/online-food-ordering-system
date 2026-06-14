import { useNavigate } from "react-router-dom";

function Success() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", padding: "30px" }}>
      <h1>🎉 Order Successful!</h1>

      <p>Your order has been placed successfully.</p>

      <button
        onClick={() => navigate("/")}
        style={{
          marginTop: "20px",
          background: "green",
          color: "white",
          padding: "10px 20px",
          border: "none",
          cursor: "pointer",
        }}
      >
        Go Home
      </button>
    </div>
  );
}

export default Success;