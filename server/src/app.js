
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const mongoose = require('mongoose');
const authRoutes = require('./routes/authRoutes');
const monitorRoutes = require('./routes/monitorRoutes');
const incidentRoutes = require('./routes/incidentRoutes');



const app = express();

// Security middleware
app.use(helmet());


// Allow frontend requests
app.use(cors({ origin: process.env.CLIENT_URL }));

// Parse incoming JSON
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/monitors', monitorRoutes);
app.use('/api/incidents', incidentRoutes);


// Log HTTP requests
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

// Health check route
app.get('/api/health', (req, res) => {
  const dbState =
    mongoose.connection.readyState === 1
      ? 'connected'
      : 'disconnected';

  res.json({
    status: 'ok',
    database: dbState
  });
});

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    message: 'Route not found'
  });
});

module.exports = app;
