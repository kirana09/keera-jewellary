const express = require('express');
const mongoose = require('mongoose');
const app = express();

console.log('Testing route imports...');

try {
  const authRoutes = require('./routes/auth');
  console.log('✅ Auth routes loaded successfully');
} catch (error) {
  console.log('❌ Failed to load auth routes:', error.message);
}

try {
  const productRoutes = require('./routes/products');
  console.log('✅ Product routes loaded successfully');
} catch (error) {
  console.log('❌ Failed to load product routes:', error.message);
}

console.log('\nChecking if files exist:');
const fs = require('fs');
const files = [
  './routes/auth.js',
  './models/User.js',
  './middleware/auth.js'
];

files.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file} exists`);
  } else {
    console.log(`❌ ${file} MISSING`);
  }
});

process.exit();