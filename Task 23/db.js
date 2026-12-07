const mongoose = require("mongoose");

mongoose
  .connect("mongodb://localhost:27017/studentdb")
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((err) => console.log(err));

module.exports = mongoose;