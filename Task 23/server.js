const express = require('express');
const add = express();

const POST = 3000;

add.get("/about" , (req,res) => {
  res.send("About Page ");
});
add.get("/" , (req,res) => {
  res.send("Hello, World!");
});

add.listen(POST, () => {
  console.log(`Server is running on port ${POST}`);
});