const express = require("express");
const session = require("express-session");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));

// Configure session
app.use(session({
  secret: "mySecretKey",       // used to sign the session ID cookie
  resave: false,               // don't save session if unmodified
  saveUninitialized: false,    // don't create empty sessions
  cookie: { maxAge: 60000 }    // cookie expires in 1 minute
}));

// Login page
app.get("/", (req, res) => {
  if (req.session.username) {
    res.send(`
      <h1>Welcome, ${req.session.username}!</h1>
      <a href="/logout">Logout</a>
    `);
  } else {
    res.send(`
      <h1>Login</h1>
      <form method="POST" action="/login">
        <input type="text" name="username" placeholder="Enter username" required />
        <button type="submit">Login</button>
      </form>
    `);
  }
});

// Handle login
app.post("/login", (req, res) => {
  const { username } = req.body;

  // Save username in session
  req.session.username = username;

  console.log("New session created for:", username);
  res.redirect("/");
});

// Logout route
app.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.send("Error logging out");
    }
    res.clearCookie("connect.sid"); // clear the session cookie
    res.redirect("/");
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
