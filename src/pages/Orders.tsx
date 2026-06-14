import { useEffect, useState } from "react";

function Orders() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    const data = localStorage.getItem("orders");
    if (data) setOrders(JSON.parse(data));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>📦 Order History</h1>

      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        orders.map((order, i) => (
          <div
            key={i}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <h3>Order #{order.id}</h3>
            <p>{order.date}</p>

            {order.items.map((item: any, j: number) => (
              <p key={j}>
                {item.name} - Rs. {item.price} x {item.qty}
              </p>
            ))}
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;