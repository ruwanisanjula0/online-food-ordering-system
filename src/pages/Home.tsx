import { useEffect, useState } from "react";

function Home() {
  const [foods, setFoods] = useState<any[]>([]);

  useEffect(() => {
    setFoods([
      { id: 1, name: "Burger", price: 1200 },
      { id: 2, name: "Pizza", price: 1800 },
      { id: 3, name: "Rice", price: 900 },
    ]);
  }, []);

  const addToCart = (item: any) => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");

    const exist = cart.find((c: any) => c.id === item.id);

    let updated;

    if (exist) {
      updated = cart.map((c: any) =>
        c.id === item.id ? { ...c, qty: c.qty + 1 } : c
      );
    } else {
      updated = [...cart, { ...item, qty: 1 }];
    }

    localStorage.setItem("cart", JSON.stringify(updated));

    alert("Added to cart ✔");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>🍔 Food List</h1>

      {foods.map((food) => (
        <div
          key={food.id}
          style={{
            border: "1px solid #ddd",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h3>{food.name}</h3>
          <p>Rs. {food.price}</p>

          <button
            onClick={() => addToCart(food)}
            style={{
              background: "green",
              color: "white",
              padding: "5px",
              border: "none",
            }}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;