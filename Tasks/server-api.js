const express = require("express");

const app = express();
const PORT = 5000;

// Home route (for testing)
app.get("/", (req, res) => {
  res.send("API Server is Running ✅");
});

// /students route
app.get("/students", (req, res) => {
  res.json([
    { name: "Amit", course: "AI" },
    { name: "Riya", course: "FullStack" },
    { name: "Rahul", course: "DataScience" }
  ]);
});

// /courses route
app.get("/courses", (req, res) => {
  res.json(["AI", "ML", "FullStack", "DataScience"]);
});

// Start server
app.listen(PORT, () => {
  console.log(`API Server running on http://localhost:${PORT}`);
});