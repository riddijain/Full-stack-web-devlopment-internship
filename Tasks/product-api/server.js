const express = require("express");
const app = express();

const productRoutes = require("./routes/productRoutes");

app.use(express.json());

// Routes
app.use("/products", productRoutes);

// Home
app.get("/", (req, res) => {
  res.send("Product API Running 🚀");
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});