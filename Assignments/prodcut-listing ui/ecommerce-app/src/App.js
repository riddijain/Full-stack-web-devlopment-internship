import React, { useState } from "react";
import "./App.css";

function App() {

  const productsData = [
    { id: 1, name: "Laptop", category: "Electronics", price: 50000 },
    { id: 2, name: "Shoes", category: "Fashion", price: 2000 },
    { id: 3, name: "Phone", category: "Electronics", price: 30000 },
    { id: 4, name: "T-Shirt", category: "Fashion", price: 800 },
    { id: 5, name: "Headphones", category: "Electronics", price: 1500 },
  ];

  const [products] = useState(productsData);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProducts = products.filter((product) => {
    return (
      (category === "All" || product.category === category) &&
      product.name.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="container">

      <h1>Product Listing</h1>

      {/* Filters */}
      <div className="filters">

        <input
          type="text"
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setCategory(e.target.value)}>
          <option>All</option>
          <option>Electronics</option>
          <option>Fashion</option>
        </select>

      </div>

      {/* Product Cards */}
      <div className="product-grid">

        {filteredProducts.map((product) => (
          <div key={product.id} className="card">

            <h3>{product.name}</h3>
            <p>{product.category}</p>
            <h4>₹{product.price}</h4>

          </div>
        ))}

      </div>

    </div>
  );
}

export default App;