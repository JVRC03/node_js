const express = require("express");
const app = express();

// Middleware 1 - Logger
app.use((req, res, next) => {
  console.log(`[Logger] ${req.method} request to ${req.url}`);
  next();
});

// Middleware 2 - Add request time
app.use((req, res, next) => {
  req.requestTime = new Date().toISOString();
  next();
});

// Middleware 3 - Custom Header
app.use((req, res, next) => {
  res.setHeader("X-Powered-By", "Express Middleware Example");
  next();
});

// Route for homepage
app.get("/", (req, res) => {
  res.send(`Hello! This request was received at ${req.requestTime}`);
});

// Route for users
app.get("/users", (req, res) => {
  res.json([
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
    { id: 3, name: "Charlie" }
  ]);
});

// Start server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
