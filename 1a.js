// server.js
const express = require("express");
const app = express();
app.use(express.json());

let users = [];

// Add single or multiple users
app.post("/users", (req, res) => {
  if (Array.isArray(req.body)) {
    req.body.forEach(user => users.push(user));
  } else {
    users.push(req.body);
  }
  res.json({ message: "User(s) added successfully", users });
});

// Retrieve all users
app.get("/users", (req, res) => {
  res.json(users);
});

// Delete a user by id
app.delete("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const initialLength = users.length;
  users = users.filter(user => user.id !== id);

  if (users.length < initialLength) {
    res.json({ message: `User with id ${id} deleted`, users });
  } else {
    res.status(404).json({ message: `User with id ${id} not found` });
  }
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});