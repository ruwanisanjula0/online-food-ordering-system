import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Cart() {
  const [cart, setCart] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const data = localStorage.getItem("cart");
    if (data) setCart(JSON.parse(data));
  }, []);

  const updateStorage = (data: any[]) => {
    setCart(data);
    localStorage.setItem("cart", JSON.stringify(data));
  };

  const increaseQty = (id: number) => {
    const updated = cart.map((item) =>
      item.id === id ? { ...item, qty: item.qty + 1 } : item
    );
    updateStorage(updated);
  };

  const decreaseQty = (id: number) => {
    const updated = cart
      .map((item) =>
        item.id === id ? { ...item, qty: item.qty - 1 } : item
      )
      .filter((item) => item.qty > 0);

    updateStorage(updated);
  };

  const removeItem = (id: number) => {
    const updated = cart.filter((item) => item.id !== id);
    updateStorage(updated);
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div style={{ padding: "20px" }}>
      <h1>🛒 Cart</h1>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              style={{
                border: "1px solid #ddd",
                padding: "10px",
                marginBottom: "10px",
              }}
            >
              <h3>{item.name}</h3>
              <p>Rs. {item.price}</p>
              <p>Qty: {item.qty}</p>

              {/* ➕ ➖ REMOVE BUTTONS */}
              <button onClick={() => increaseQty(item.id)}>+</button>
              <button onClick={() => decreaseQty(item.id)}>-</button>
              <button
                onClick={() => removeItem(item.id)}
                style={{ color: "red" }}
              >
                Remove
              </button>
            </div>
          ))}

          <h2>Total: Rs. {total}</h2>

          <button
            onClick={() => navigate("/checkout")}
            style={{
              background: "green",
              color: "white",
              padding: "10px",
              border: "none",
            }}
          >
            Checkout
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;