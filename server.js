const express = require('express');
const jwt = require('jsonwebtoken');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
// Use a secret key for JWT (in production, store this in an environment variable)
const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key';

// Hardcoded dummy users with email and password
const DUMMY_USERS = [
  {
    email: 'admin@example.com',
    password: 'admin123'
  },
  {
    email: 'user1@example.com',
    password: 'password123'
  },
  {
    email: 'test@example.com',
    password: 'testpass'
  }
];

// Middleware
app.use(cors());
app.use(express.json());

// Simple login route
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  // Basic validation
  if (!email || !password) {
    return res.status(400).json({
      error: 'Email and password are required'
    });
  }

  // Check if email exists in our hardcoded users
  const user = DUMMY_USERS.find(u => u.email === email);

  if (!user) {
    return res.status(401).json({
      error: 'Invalid email or password'
    });
  }

  // Check if password matches
  if (user.password !== password) {
    return res.status(401).json({
      error: 'Invalid email or password'
    });
  }

  // Generate JWT token
  const token = jwt.sign(
    {
      email: email,
      // Add timestamp to make each token unique
      iat: Math.floor(Date.now() / 1000),
    },
    JWT_SECRET,
    { expiresIn: '24h' } // Token expires in 24 hours
  );

  // Return the token
  res.json({
    token: token,
    message: 'Login successful',
    email: email
  });
});

// Health check route
app.get('/', (req, res) => {
  res.json({ message: 'Login Backend is running!' });
});

// Handle 404
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});