import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const [cart, setCart] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const data = localStorage.getItem("cart");
    if (data) setCart(JSON.parse(data));
  }, []);

  const placeOrder = () => {
    if (cart.length === 0) {
      alert("Cart is empty ❌");
      return;
    }

    // get old orders
    const oldOrders = JSON.parse(localStorage.getItem("orders") || "[]");

    const newOrder = {
      id: Date.now(),
      items: cart,
      date: new Date().toLocaleString(),
    };

    // save order
    localStorage.setItem(
      "orders",
      JSON.stringify([...oldOrders, newOrder])
    );

    // clear cart
    localStorage.removeItem("cart");

    alert("Order Placed ✔");

    // ✅ GO SUCCESS PAGE
    navigate("/success");
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div style={{ padding: "20px" }}>
      <h1>🧾 Checkout</h1>

      {cart.length === 0 ? (
        <p>No items</p>
      ) : (
        <>
          {cart.map((item, i) => (
            <div key={i}>
              {item.name} - Rs. {item.price} x {item.qty}
            </div>
          ))}

          <h2>Total: Rs. {total}</h2>

          {/* ✅ PLACE ORDER BUTTON */}
          <button
            onClick={placeOrder}
            style={{
              background: "blue",
              color: "white",
              padding: "10px",
              border: "none",
              marginTop: "10px",
            }}
          >
            Place Order
          </button>
        </>
      )}
    </div>
  );
}

export default Checkout;