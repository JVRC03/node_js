const express = require("express");
const session = require("express-session");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));

// Configure session
app.use(session({
  secret: "secretKey123",       // used to sign session ID
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 60000 }     // session lasts 1 min
}));

// Dummy user (for demo purpose)
const USER = {
  username: "admin",
  password: "1234"
};

// Home route
app.get("/", (req, res) => {
  if (req.session.username) {
    res.send(`
      <h1>Welcome back, ${req.session.username}!</h1>
      <a href="/dashboard">Go to Dashboard</a><br>
      <a href="/logout">Logout</a>
    `);
  } else {
    res.send(`
      <h1>Login</h1>
      <form method="POST" action="/login">
        <input type="text" name="username" placeholder="Username" required /><br>
        <input type="password" name="password" placeholder="Password" required /><br>
        <button type="submit">Login</button>
      </form>
    `);
  }
});

// Handle login
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === USER.username && password === USER.password) {
    req.session.username = username;
    console.log("User logged in:", username);
    res.redirect("/dashboard");
  } else {
    res.send("Invalid credentials. <a href='/'>Try again</a>");
  }
});

// Protected dashboard
app.get("/dashboard", (req, res) => {
  if (req.session.username) {
    res.send(`
      <h1>Dashboard</h1>
      <p>Only logged-in users can see this.</p>
      <a href="/logout">Logout</a>
    `);
  } else {
    res.send("Access denied! <a href='/'>Login first</a>");
  }
});

// Logout
app.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) return res.send("Error logging out");
    res.clearCookie("connect.sid");
    res.redirect("/");
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
