#!/usr/bin/env node

/**
 * Backend Initialization Script for MomEase
 * This script helps set up the backend environment
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Initializing MomEase Backend...\n');

// Check if we're in the backend directory
const currentDir = process.cwd();
const backendDir = path.join(__dirname);

if (currentDir !== backendDir) {
  console.log('⚠️  Please run this script from the backend directory:');
  console.log(`   cd ${backendDir}\n`);
  process.exit(1);
}

// Check if Node.js is installed
try {
  const nodeVersion = execSync('node --version', { encoding: 'utf8' }).trim();
  console.log(`✅ Node.js version: ${nodeVersion}`);
} catch (error) {
  console.log('❌ Node.js is not installed. Please install Node.js first.');
  process.exit(1);
}

// Check if npm is installed
try {
  const npmVersion = execSync('npm --version', { encoding: 'utf8' }).trim();
  console.log(`✅ npm version: ${npmVersion}\n`);
} catch (error) {
  console.log('❌ npm is not installed. Please install Node.js (which includes npm) first.');
  process.exit(1);
}

// Check if package.json exists
if (!fs.existsSync(path.join(backendDir, 'package.json'))) {
  console.log('❌ package.json not found. Please ensure you are in the correct directory.');
  process.exit(1);
}

// Install Node.js dependencies
console.log('📦 Installing Node.js dependencies...');
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Node.js dependencies installed successfully!\n');
} catch (error) {
  console.log('❌ Failed to install Node.js dependencies.');
  process.exit(1);
}

// Check if Python is installed
try {
  const pythonVersion = execSync('python --version', { encoding: 'utf8' }).trim();
  console.log(`✅ ${pythonVersion}`);
} catch (error) {
  try {
    const pythonVersion = execSync('python3 --version', { encoding: 'utf8' }).trim();
    console.log(`✅ ${pythonVersion}`);
  } catch (error) {
    console.log('❌ Python is not installed. Please install Python first.');
    process.exit(1);
  }
}

// Check if requirements.txt exists
if (fs.existsSync(path.join(backendDir, 'requirements.txt'))) {
  console.log('🐍 Installing Python dependencies...');
  try {
    execSync('pip install -r requirements.txt', { stdio: 'inherit' });
    console.log('✅ Python dependencies installed successfully!\n');
  } catch (error) {
    console.log('❌ Failed to install Python dependencies.');
    console.log('💡 Try running: pip install -r requirements.txt manually\n');
  }
} else {
  console.log('⚠️  requirements.txt not found. Skipping Python dependency installation.\n');
}

// Create .env file if it doesn't exist
const envPath = path.join(backendDir, '.env');
if (!fs.existsSync(envPath)) {
  console.log('⚙️  Creating .env file...');
  const envContent = `PORT=3000
JWT_SECRET=momease_jwt_secret_key_change_in_production
PYTHON_AI_SERVICE_URL=http://localhost:5000
`;
  
  fs.writeFileSync(envPath, envContent);
  console.log('✅ .env file created successfully!\n');
} else {
  console.log('ℹ️  .env file already exists.\n');
}

console.log('🎉 Backend initialization complete!');
console.log('\nTo start the services:');
console.log('1. Start Node.js server: npm start');
console.log('2. In another terminal, start Python AI engine: python ai_api.py');
console.log('\n📖 Check the README.md file for detailed instructions.');