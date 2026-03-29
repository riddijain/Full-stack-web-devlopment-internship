const express = require("express");

const app = express();
const PORT = 5000;

// Function for date & time
function getDateTime() {
  return new Date().toLocaleString();
}

// Home
app.get("/", (req, res) => {
  res.send(`<h1>Welcome to My Website</h1><p>${getDateTime()}</p>`);
});

// About
app.get("/about", (req, res) => {
  res.send(`<h1>About Us</h1><p>${getDateTime()}</p>`);
});

// Services
app.get("/services", (req, res) => {
  res.send(`<h1>Our Services</h1><p>${getDateTime()}</p>`);
});

// Contact
app.get("/contact", (req, res) => {
  res.send(`<h1>Contact Us</h1><p>${getDateTime()}</p>`);
});

// Start server
app.listen(PORT, () => {
  console.log(`Website running on http://localhost:${PORT}`);
});