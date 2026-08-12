const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const { db } = require('./database');
const foundersRouter = require('./routes/founders');
const startupsRouter = require('./routes/startups');
const matchesRouter = require('./routes/matches');
const interactionsRouter = require('./routes/interactions');
const dashboardRouter = require('./routes/dashboard');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));

// API Routes
app.use('/api/founder', foundersRouter);
app.use('/api/startup', startupsRouter);
app.use('/api/matches', matchesRouter);
app.use('/api/action', interactionsRouter);
app.use('/api/dashboard', dashboardRouter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'FoundrAI 3D Full-Stack backend service is operational',
    database: 'SQLite (foundr_ai.db)',
    timestamp: new Date().toISOString()
  });
});

// Root route
app.get('/', (req, res) => {
  res.send('🚀 FoundrAI Backend API Running');
});

// Start Server
app.listen(PORT, () => {
  console.log(`\n==================================================`);
  console.log(`🚀 FoundrAI Server running on http://localhost:${PORT}`);
  console.log(`📊 Database: SQLite (foundr_ai.db)`);
  console.log(`🔌 CORS enabled for all client connections`);
  console.log(`==================================================\n`);
});

module.exports = app;
