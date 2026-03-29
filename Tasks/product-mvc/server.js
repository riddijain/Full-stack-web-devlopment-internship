const express = require("express");
const app = express();

const productRoutes = require("./routes/productRoutes");
const logger = require("./middleware/loggerMiddleware");
const errorHandler = require("./middleware/errorMiddleware");

// Middleware
app.use(express.json());
app.use(logger);

// Routes
app.use("/products", productRoutes);

// Error handler
app.use(errorHandler);

// Server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});