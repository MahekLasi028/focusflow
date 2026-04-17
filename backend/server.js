const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/focusflow")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// Schema
const Task = mongoose.model("Task", {
    title: String,
    completed: Boolean
});

// Routes

// Home test
app.get("/", (req, res) => {
    res.send("FocusFlow API Running 🚀");
});

// Add task
app.post("/tasks", async (req, res) => {
    console.log("BODY RECEIVED:", req.body); // 🔥 DEBUG LINE

    const task = new Task({
        title: req.body.title,
        completed: false
    });

    const saved = await task.save();
    res.json(saved);
});

// Get tasks
app.get("/tasks", async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});

// Toggle complete
app.put("/tasks/:id", async (req, res) => {
    const task = await Task.findById(req.params.id);
    task.completed = !task.completed;
    await task.save();
    res.json(task);
});

// Start server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});