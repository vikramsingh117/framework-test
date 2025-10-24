const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/counters', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Counter Schema
const counterSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  value: { type: Number, default: 0 },
  incrementRate: { type: Number, default: 1000 }, // milliseconds
});

const Counter = mongoose.model('Counter', counterSchema);

// Routes
app.get('/api/counters', async (req, res) => {
  try {
    const counters = await Counter.find();
    res.json(counters);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/counters', async (req, res) => {
  try {
    const { count = 10 } = req.body;
    const counters = [];
    
    for (let i = 0; i < count; i++) {
      const counter = new Counter({
        id: `counter-${i}`,
        value: 0,
        incrementRate: Math.random() * 2000 + 500, // Random rate between 500-2500ms
      });
      await counter.save();
      counters.push(counter);
    }
    
    res.json(counters);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/counters/:id', async (req, res) => {
  try {
    const counter = await Counter.findOneAndUpdate(
      { id: req.params.id },
      { $inc: { value: 1 } },
      { new: true }
    );
    res.json(counter);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Bulk increment all counters
app.put('/api/counters/bulk-increment', async (req, res) => {
  try {
    const result = await Counter.updateMany({}, { $inc: { value: 1 } });
    const counters = await Counter.find();
    res.json(counters);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/counters', async (req, res) => {
  try {
    await Counter.deleteMany({});
    res.json({ message: 'All counters deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
