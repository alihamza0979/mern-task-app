require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('require'); // Note: ensure you use require('cors')
const corsModule = require('cors');
const Task = require('./models/Task');

const app = express();
app.use(corsModule()); // Enable CORS so your React app can talk to the backend
app.use(express.json());

// 1. GET /items : Fetch all task documents
app.get('/items', async (req, res) => {
    try {
        const tasks = await Task.find().sort({ createdAt: -1 });
        res.status(200).json(tasks);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. POST /items : Create a new task document
app.post('/items', async (req, res) => {
    try {
        const newTask = new Task(req.body);
        const savedTask = await newTask.save();
        res.status(201).json(savedTask);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// 3. DELETE /items/:id : Delete a task by ID
app.delete('/items/:id', async (req, res) => {
    try {
        const target = await Task.findByIdAndDelete(req.params.id);
        if (!target) return res.status(404).json({ error: 'Task not found' });
        res.status(200).json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

mongoose.connect(process.env.MONGODB_URI)
    .then(() => app.listen(5000, () => console.log('Backend online on port 5000')))
    .catch(err => console.error(err));