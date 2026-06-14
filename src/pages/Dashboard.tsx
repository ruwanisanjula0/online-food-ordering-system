import { useEffect, useState } from "react";

function Dashboard() {
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    const cart = localStorage.getItem("cart");
    const orderData = localStorage.getItem("orders");

    if (cart) setCartItems(JSON.parse(cart));
    if (orderData) setOrders(JSON.parse(orderData));
  }, []);

  const totalCart = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const totalOrders = orders.length;

  const totalOrderValue = orders.reduce((sum, order) => {
    return (
      sum +
      order.items.reduce(
        (s: number, item: any) => s + item.price * item.qty,
        0
      )
    );
  }, 0);

  return (
    <div style={{ padding: "20px" }}>
      <h1>📊 Dashboard</h1>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <div style={boxStyle}>
          <h3>🛒 Cart Items</h3>
          <h2>{cartItems.length}</h2>
        </div>

        <div style={boxStyle}>
          <h3>📦 Orders</h3>
          <h2>{totalOrders}</h2>
        </div>

        <div style={boxStyle}>
          <h3>💰 Cart Value</h3>
          <h2>Rs. {totalCart}</h2>
        </div>

        <div style={boxStyle}>
          <h3>💰 Total Orders Value</h3>
          <h2>Rs. {totalOrderValue}</h2>
        </div>
      </div>
    </div>
  );
}

const boxStyle: any = {
  padding: "20px",
  border: "1px solid #ccc",
  borderRadius: "10px",
  width: "200px",
  textAlign: "center",
};

export default Dashboard;