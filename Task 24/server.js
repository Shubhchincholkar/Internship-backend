// server.js
// Notes App REST API — Express.js + MongoDB (Mongoose)

const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json()); // parses incoming JSON body into req.body

// ---------- 1. Connect to MongoDB ----------
mongoose
  .connect("mongodb://127.0.0.1:27017/notesApp")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB connection error:", err));

// ---------- 2. Note Schema/Model ----------
const noteSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const Note = mongoose.model("Note", noteSchema);




app.post("/notes", async (req, res) => {
  try {
    const note = await Note.create(req.body); // req.body = { title, description }
    res.status(201).json(note);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


app.get("/notes", async (req, res) => {
  const notes = await Note.find();
  res.status(200).json(notes);
});


app.get("/notes/:id", async (req, res) => {
  const note = await Note.findById(req.params.id);
  if (!note) return res.status(404).json({ error: "Note not found" });
  res.status(200).json(note);
});


app.put("/notes/:id", async (req, res) => {
  const note = await Note.findByIdAndUpdate(req.params.id, req.body, {
    new: true, // return the updated doc, not the old one
    runValidators: true,
  });
  if (!note) return res.status(404).json({ error: "Note not found" });
  res.status(200).json(note);
});


app.patch("/notes/:id", async (req, res) => {
  const note = await Note.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!note) return res.status(404).json({ error: "Note not found" });
  res.status(200).json(note);
});


app.delete("/notes/:id", async (req, res) => {
  const note = await Note.findByIdAndDelete(req.params.id);
  if (!note) return res.status(404).json({ error: "Note not found" });
  res.status(200).json({ message: "Note deleted successfully" });
});


app.listen(4000, () => console.log("Server running on http://localhost:5000"));