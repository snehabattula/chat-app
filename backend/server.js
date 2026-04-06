const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 👉 Replace with your MongoDB Atlas URL
mongoose.connect("mongodb+srv://snehabattula:sneha2609@cluster0.edrgfv2.mongodb.net/?appName=Cluster0")
  .then(() => console.log("DB Connected"))
  .catch(err => console.log(err));

// Schema
const MessageSchema = new mongoose.Schema({
  content: String,
  timestamp: { type: Date, default: Date.now },
  deletedForEveryone: { type: Boolean, default: false },
  pinned: { type: Boolean, default: false }
});

const Message = mongoose.model("Message", MessageSchema);

// Send message
app.post("/messages", async (req, res) => {
  const msg = await Message.create({ content: req.body.content });
  res.json(msg);
});

// Get messages
app.get("/messages", async (req, res) => {
  const msgs = await Message.find().sort({ timestamp: 1 });
  res.json(msgs);
});

// Delete for everyone
app.put("/messages/delete-everyone/:id", async (req, res) => {
  await Message.findByIdAndUpdate(req.params.id, {
    deletedForEveryone: true
  });
  res.send("Deleted");
});

// Pin message
app.put("/messages/pin/:id", async (req, res) => {
  const msg = await Message.findById(req.params.id);
  msg.pinned = !msg.pinned;
  await msg.save();
  res.json(msg);
});

// Start server
app.listen(5000, () => console.log("Server running on port 5000"));