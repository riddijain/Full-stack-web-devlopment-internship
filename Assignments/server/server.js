const express = require("express");

const app = express();
const PORT = 5000;

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to Home Page");
});

// About route
app.get("/about", (req, res) => {
  res.send("This is About Page");
});

// Contact route
app.get("/contact", (req, res) => {
  res.send("This is Contact Page");
});

// Services route
app.get("/services", (req, res) => {
  res.send("Our Services Page");
});

// Server start
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});