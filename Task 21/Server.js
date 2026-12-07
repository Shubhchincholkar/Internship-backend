const express = require("express");
const app = express();
const PORT = 3000;
// Home
app.get("/", (req, res) => {
   res.send(`
    <h1 style="font-size: 48px;">Welcome to Home Page</h1>
  `);
});
// About
app.get("/about", (req, res) => {
       res.send(`
    <h1 style="font-size: 48px;">This is About Page</h1>
  `);
});
// Contact
app.get("/contact", (req, res) => {
       res.send(`
    <h1 style="font-size: 48px;">Contact Us Page</h1>
  `);
});
// Services
app.get("/services", (req, res) => {
      res.send(`
    <h1 style="font-size: 48px;">Services Page</h1>
  `);
});
// Dynamic Student Route
app.get("/student/:id", (req, res) => {
    res.send(`
        <h1 style = "font-size : 48px;">Student ID: ${req.params.id}</h1>
    `);
});
// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});