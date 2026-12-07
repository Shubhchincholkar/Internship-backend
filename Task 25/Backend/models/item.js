const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  price: Number,
  imageUrl: String,
}, { timestamps: true });

module.exports = mongoose.model("Item", itemSchema);