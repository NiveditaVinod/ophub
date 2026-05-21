// index.js — Entry point of the entire backend
// This is the first file Node.js runs

// Load environment variables from .env file
// Must be called before anything else that uses env vars
require('dotenv').config()

const express = require('express')
const cors = require('cors')

// Create the Express application
// app is the core object — everything attaches to it
const app = express()

// ============================================
// MIDDLEWARE SETUP
// These run on EVERY request before routing
// ============================================

// Allows React frontend (different port/domain) to make requests
// Without this, browsers block cross-origin requests by default
app.use(cors())

// Tells Express to parse incoming JSON request bodies
// Without this, req.body would be undefined
app.use(express.json())

// ============================================
// ROUTES
// ============================================

// Health check route — used to verify server is running
// Deployment platforms ping this to know your server is alive
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'OpHub server is running',
    environment: process.env.NODE_ENV
  })
})

// Catch-all for undefined routes
// If no route matched above, send 404
app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    message: `Route ${req.method} ${req.url} not found`
  })
})

// ============================================
// START SERVER
// ============================================

// Read PORT from environment variable
// If not set, default to 5000
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
  console.log(`Environment: ${process.env.NODE_ENV}`)
  console.log(`Health check: http://localhost:${PORT}/health`)
})