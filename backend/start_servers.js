#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

console.log('Starting MomEase backend servers...');

// Start Node.js Express server
const nodeServer = spawn('node', ['server.js'], {
  cwd: __dirname,
  stdio: 'inherit'
});

nodeServer.on('error', (error) => {
  console.error('Error starting Node.js server:', error);
});

nodeServer.on('close', (code) => {
  console.log(`Node.js server exited with code ${code}`);
});

// Start Python AI API server
const pythonServer = spawn('python', ['ai_api.py'], {
  cwd: __dirname,
  stdio: 'inherit'
});

pythonServer.on('error', (error) => {
  console.error('Error starting Python AI server:', error);
});

pythonServer.on('close', (code) => {
  console.log(`Python AI server exited with code ${code}`);
});

console.log('Servers started successfully!');
console.log('Node.js Express server running on port 3000');
console.log('Python AI API server running on port 5000');
console.log('Press Ctrl+C to stop both servers');

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\nShutting down servers...');
  nodeServer.kill();
  pythonServer.kill();
  process.exit(0);
});