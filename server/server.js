import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

// โหลดค่า Environment Variables
dotenv.config();

const app = express();
const dbUrl = process.env.MONGO_URI;
const Port = process.env.PORT;

app.use(express.json());
app.use(cors());

// เชื่อมต่อ MongoDB
mongoose.connect(dbUrl)
    .then(() => console.log("✅ Connected to MongoDB"))
    .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// สร้าง Model (Schema)
const Todo = mongoose.model('Todo', new mongoose.Schema({
    text: { type: String, required: true },
    complete: { type: Boolean, default: false }
}));

// API Endpoints
app.get('/todos', async (req, res) => {
    const todos = await Todo.find();
    res.json(todos);
});

app.post('/todos/new', async (req, res) => {
    const todo = new Todo({ text: req.body.text });
    await todo.save();
    res.json(todo);
});

app.delete('/todos/delete/:id', async (req, res) => {
    const result = await Todo.findByIdAndDelete(req.params.id);
    res.json(result);
});

app.put('/todos/complete/:id', async (req, res) => {
    const todo = await Todo.findById(req.params.id);
    todo.complete = !todo.complete;
    await todo.save();
    res.json(todo);
});

app.listen(Port, () => console.log(`✅ Server started on port ${Port}`));