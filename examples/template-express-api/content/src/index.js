const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || ${{ values.port }};
const BASE_PATH = '${{ values.basePath }}';

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get(`${BASE_PATH}/health`, (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    service: '${{ values.name }}',
    version: '${{ values.version }}'
  });
});

// Root endpoint
app.get(`${BASE_PATH}/`, (req, res) => {
  res.json({
    message: 'Welcome to ${{ values.name }} API',
    description: '${{ values.description }}',
    version: '${{ values.version }}',
    basePath: BASE_PATH,
    endpoints: {
      health: `${BASE_PATH}/health`,
      docs: `${BASE_PATH}/docs`,
      api: `${BASE_PATH}/api`
    }
  });
});

// Example API endpoints
app.get(`${BASE_PATH}/api/items`, (req, res) => {
  res.json({
    items: [
      { id: 1, name: 'Item 1', description: 'First item' },
      { id: 2, name: 'Item 2', description: 'Second item' }
    ]
  });
});

app.get(`${BASE_PATH}/api/items/:id`, (req, res) => {
  const { id } = req.params;
  res.json({
    id: parseInt(id),
    name: `Item ${id}`,
    description: `Description for item ${id}`
  });
});

app.post(`${BASE_PATH}/api/items`, (req, res) => {
  const { name, description } = req.body;
  res.status(201).json({
    id: Date.now(),
    name,
    description,
    createdAt: new Date().toISOString()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Something went wrong!',
    message: err.message
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Endpoint not found',
    path: req.originalUrl
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 ${{ values.name }} API server running on port ${PORT}`);
  console.log(`📖 API Documentation available at ${BASE_PATH}/docs`);
  console.log(`🏥 Health check available at ${BASE_PATH}/health`);
});

module.exports = app;
