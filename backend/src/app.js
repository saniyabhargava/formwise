// backend/src/app.js
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const compression = require('compression'); 

const app = express();                   

// middleware
app.use(morgan('dev'));
app.use(express.json());
app.use(cors({ origin: ['http://localhost:5173'], credentials: true }));
app.use(compression()); 

// health
app.get('/api/v1/health', (_req, res) => res.json({ status: 'ok' }));

// routes
app.use('/api/v1/auth', require('./routes/authRoutes'));
app.use('/api/v1/forms', require('./routes/formRoutes'));

// 404
app.use((req, res) =>
  res.status(404).json({ message: `Not found: ${req.method} ${req.originalUrl}` })
);

module.exports = app;
