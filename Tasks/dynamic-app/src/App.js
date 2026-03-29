import React, { useState, useEffect } from "react";

function App() {

  const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Phone", price: 30000 },
    { id: 3, name: "Shoes", price: 2000 }
  ];

  const [cart, setCart] = useState([]);

  // Add to cart
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  // useEffect to log cart updates
  useEffect(() => {
    console.log("Cart updated:", cart);
  }, [cart]);

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>

      <h1>🛍️ Product Cart</h1>

      <h2>Cart Count: {cart.length}</h2>

      <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>

        {products.map((product) => (
          <div key={product.id} style={{
            border: "1px solid #ccc",
            padding: "15px",
            borderRadius: "10px",
            width: "200px"
          }}>

            <h3>{product.name}</h3>
            <p>₹{product.price}</p>

            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default App;