const express = require("express");
const app = express();
const PORT = 3000;

// Set EJS as the template engine
app.set("view engine", "ejs");

// Route
app.get("/", (req, res) => {
  const data = {
    title: "Express with EJS",
    message: "Hello, this is rendered using a template engine!"
  };
  res.render("index", data); // render views/index.ejs
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
