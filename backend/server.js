const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const authRoutes = require('./routes/authRoutes');
const algorithmRoutes = require('./routes/algorithmRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection with Mongoose
// Following mongodb-connection skill: Optimized for traditional long-running Express server
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      // Connection pool optimization for traditional server (OLTP workload)
      maxPoolSize: 50,           // Peak concurrent requests
      minPoolSize: 10,           // Pre-warmed connections ready for traffic
      maxIdleTimeMS: 600000,     // 10 minutes - persistent connections for stable servers
      connectTimeoutMS: 10000,   // 10 seconds - fail fast on connection issues
      socketTimeoutMS: 30000,    // 30 seconds - prevent hanging queries
      serverSelectionTimeoutMS: 5000, // 5 seconds - quick failover on replica set changes
      retryWrites: true,         // Enable automatic retry on transient errors
      family: 4                  // Force IPv4 (prevents dual-stack issues on some systems)
    });
    
    console.log('✓ MongoDB connected successfully');
  } catch (error) {
    console.error('✗ MongoDB connection failed:', error.message);
    process.exit(1);
  }
};

// Initialize MongoDB connection
connectDB();

// JWT Authentication Middleware
const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const decoded = require('jsonwebtoken').verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/algorithms', authMiddleware, algorithmRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'Backend is running', timestamp: new Date().toISOString() });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error Handler
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(err.statusCode || 500).json({ 
    error: err.message || 'Internal server error' 
  });
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

module.exports = app;