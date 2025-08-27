/**
 * TEST 1: JavaScript Fundamentals Assessment
 * Focus: Loops, Functions, Conditions
 * Time Limit: 15 minutes
 *
 * Instructions: Complete all functions below. Write clean, readable code.
 * Test your solutions by running: node test1-fundamentals.js
 */

console.log("=== TEST 1: JavaScript Fundamentals ===\n");

// QUESTION 1: Temperature Analysis System (8 points)
/**
 * Write a function that analyzes daily temperature readings and returns:
 * - average: average temperature
 * - highest: highest temperature recorded
 * - lowest: lowest temperature recorded
 * - hotDays: array of temperatures >= 30°C
 * - coldDays: array of temperatures <= 0°C
 * - totalReadings: number of temperature readings
 *
 * Use appropriate loop types for different operations.
 */
function analyzeTemperatures(temperatures) {
  // TODO: Implement this function
  // Your code here
}

// Test cases for Question 1
console.log("Question 1 Tests:");
console.log(analyzeTemperatures([22, 35, -5, 18, 31, 2, 40]));
// Expected: { average: 20.43, highest: 40, lowest: -5, hotDays: [35, 31, 40], coldDays: [-5], totalReadings: 7 }

console.log(analyzeTemperatures([15, 8, 12, 25]));
// Expected: { average: 15, highest: 25, lowest: 8, hotDays: [], coldDays: [], totalReadings: 4 }

console.log(analyzeTemperatures([]));
// Expected: { average: 0, highest: null, lowest: null, hotDays: [], coldDays: [], totalReadings: 0 }

console.log("\n" + "=".repeat(50) + "\n");

// QUESTION 2: Password Strength Validator (8 points)
/**
 * Create a function that validates password strength based on these rules:
 * - Length < 6: return "weak: too short"
 * - Length 6-8 with letters only: return "medium: add numbers or symbols"
 * - Length >= 9 with mixed case and numbers: return "strong: secure password"
 * - If contains symbols (@, #, $, %, etc.): return "very strong: excellent security"
 * - If input is empty/null/undefined: return "error: no password provided"
 */
function validatePassword(password) {
  // TODO: Implement this function
  // Your code here
}

// Test cases for Question 2
console.log("Question 2 Tests:");
console.log(validatePassword("123")); // Expected: "weak: too short"
console.log(validatePassword("hello")); // Expected: "medium: add numbers or symbols"
console.log(validatePassword("Password123")); // Expected: "strong: secure password"
console.log(validatePassword("MyPass@123")); // Expected: "very strong: excellent security"
console.log(validatePassword("")); // Expected: "error: no password provided"
console.log(validatePassword(null)); // Expected: "error: no password provided"

console.log("\n" + "=".repeat(50) + "\n");
