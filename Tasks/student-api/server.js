const express = require("express");
const app = express();

const studentRoutes = require("./routes/studentRoutes");
const logger = require("./middleware/loggerMiddleware");
const errorHandler = require("./middleware/errorMiddleware");

// Middleware
app.use(express.json());
app.use(logger);

// Routes
app.use("/students", studentRoutes);

// Home route
app.get("/", (req, res) => {
  res.send("Student API Running 🚀");
});

// Error handler
app.use(errorHandler);

// Server
app.listen(5001, () => {
  console.log("Server running on http://localhost:5001");
});