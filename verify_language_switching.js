// Language Switching Verification Script
// This script verifies that the language switching functionality is working correctly

console.log("=== Language Switching Verification ===");

// Test 1: Check if language-switcher.js is loaded
console.log("Test 1: Checking if language-switcher.js is loaded...");
if (typeof switchLanguage === 'function') {
    console.log("✓ switchLanguage function is available");
} else {
    console.log("✗ switchLanguage function is NOT available");
}

if (typeof getCurrentLanguage === 'function') {
    console.log("✓ getCurrentLanguage function is available");
} else {
    console.log("✗ getCurrentLanguage function is NOT available");
}

if (typeof translate === 'function') {
    console.log("✓ translate function is available");
} else {
    console.log("✗ translate function is NOT available");
}

// Test 2: Check if language data is loaded
console.log("\nTest 2: Checking if language data is loaded...");
if (typeof languageData !== 'undefined') {
    console.log("✓ Language data is loaded");
    console.log("  Supported languages:", Object.keys(languageData));
} else {
    console.log("✗ Language data is NOT loaded");
}

// Test 3: Test language switching functionality
console.log("\nTest 3: Testing language switching functionality...");

// Save current language
const originalLang = getCurrentLanguage();
console.log("  Original language:", originalLang);

// Test switching to Hindi
console.log("  Switching to Hindi...");
switchLanguage('hi');
const hindiLang = getCurrentLanguage();
console.log("  Current language after switching to Hindi:", hindiLang);

// Test switching to Telugu
console.log("  Switching to Telugu...");
switchLanguage('te');
const teluguLang = getCurrentLanguage();
console.log("  Current language after switching to Telugu:", teluguLang);

// Test switching to English
console.log("  Switching to English...");
switchLanguage('en');
const englishLang = getCurrentLanguage();
console.log("  Current language after switching to English:", englishLang);

// Restore original language
console.log("  Restoring original language...");
switchLanguage(originalLang);
const restoredLang = getCurrentLanguage();
console.log("  Language after restoration:", restoredLang);

// Test 4: Test translation functionality
console.log("\nTest 4: Testing translation functionality...");
const testKeys = ['nav_home', 'dashboard_title', 'welcome_message'];
testKeys.forEach(key => {
    const enTranslation = translate(key);
    console.log(`  Translation for '${key}' in English:`, enTranslation);
});

// Test 5: Check for duplicate language switching implementations
console.log("\nTest 5: Checking for duplicate language switching implementations...");
const languageItems = document.querySelectorAll('[data-lang]');
console.log("  Found", languageItems.length, "language switcher items");

// Check if there are any onclick handlers that might conflict
let conflictingHandlers = 0;
languageItems.forEach(item => {
    if (item.onclick || item.hasAttribute('onclick')) {
        conflictingHandlers++;
    }
});

if (conflictingHandlers > 0) {
    console.log("  Warning: Found", conflictingHandlers, "items with onclick handlers that might conflict");
} else {
    console.log("  ✓ No conflicting onclick handlers found");
}

console.log("\n=== Verification Complete ===");