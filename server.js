const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory bookings
let bookings = [];

// API endpoint to receive bookings
app.post('/api/book', (req, res) => {
  const { name, phone, service, date, time, notes } = req.body;

  // Basic validation
  if (!name || !phone || !service || !date || !time) {
    return res.status(400).json({ message: 'Please fill all required fields.' });
  }

  const booking = { name, phone, service, date, time, notes, id: Date.now() };
  bookings.push(booking);

  res.status(201).json({ message: 'Booking confirmed!', booking });
});

// Optional: view all bookings (admin/testing)
app.get('/api/bookings', (req, res) => {
  res.json(bookings);
});

// Catch-all route to serve frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Salon Lux server running at http://localhost:${PORT}`);
});

