const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Get all complaints (for admin)
app.get('/api/complaints', (req, res) => {
  try {
    const complaints = db.prepare('SELECT * FROM complaints ORDER BY created_at DESC').all();
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create a new complaint (user)
app.post('/api/complaints', (req, res) => {
  const { name, phone, category, description, location } = req.body;
  try {
    const stmt = db.prepare(`
      INSERT INTO complaints (name, phone, category, description, location)
      VALUES (?, ?, ?, ?, ?)
    `);
    const result = stmt.run(name, phone, category, description, location);
    res.status(201).json({ id: result.lastInsertRowid });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update complaint status (admin)
app.put('/api/complaints/:id', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    const stmt = db.prepare('UPDATE complaints SET status = ? WHERE id = ?');
    const result = stmt.run(status, id);
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Complaint not found' });
    }
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});