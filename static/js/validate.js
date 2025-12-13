// Simple validation script to check if language-switcher.js has valid syntax
try {
  // This will throw an error if there's a syntax error in language-switcher.js
  require('./language-switcher.js');
  console.log('language-switcher.js has valid syntax');
} catch (error) {
  console.error('Syntax error in language-switcher.js:', error.message);
}