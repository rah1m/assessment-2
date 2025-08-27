/**
 * TEST 4: 'this' Keyword and Advanced Concepts Assessment
 * Focus: 'this' binding, call/apply/bind, prototypes, advanced patterns
 * Time Limit: 20 minutes
 *
 * Instructions: Demonstrate understanding of 'this' binding rules, method borrowing,
 * and advanced JavaScript concepts. Run: node test4-this-advanced.js
 */

console.log("=== TEST 4: 'this' Keyword and Advanced Concepts ===\n");

// QUESTION 1: 'this' Binding Analysis (18 points)
/**
 * Analyze the following code snippets and predict what 'this' refers to
 * in each context. Explain the binding rules that apply.
 */

console.log("Question 1: 'this' Binding Analysis");
console.log("Predict what 'this' refers to in each case:\n");

// Test object for demonstrations
const testObj = {
  name: "TestObject",
  regularMethod: function () {
    console.log("Regular method - this.name:", this.name);

    // Inner function
    const innerFunction = function () {
      console.log("Inner function - this.name:", this.name);
    };
    innerFunction();

    // Arrow function
    const arrowFunction = () => {
      console.log("Arrow function - this.name:", this.name);
    };
    arrowFunction();
  },

  arrowMethod: () => {
    console.log("Arrow method - this.name:", this.name);
  },
};

/*
TODO: Predict and explain each scenario:

1. testObj.regularMethod() - 'this' in regularMethod:
   Prediction: 
   Explanation: 

2. innerFunction() inside regularMethod:
   Prediction: 
   Explanation: 

3. arrowFunction() inside regularMethod:
   Prediction: 
   Explanation: 

4. testObj.arrowMethod():
   Prediction: 
   Explanation: 

5. const method = testObj.regularMethod; method();
   Prediction: 
   Explanation: 
*/

// Uncomment to test your predictions:
// console.log("=== Testing 'this' binding ===");
// testObj.regularMethod();
// testObj.arrowMethod();
// const method = testObj.regularMethod;
// method();

console.log("\n" + "=".repeat(50) + "\n");

// QUESTION 5: Event Loop - Micro/Macro Task Queue (15 points)
/**
 * Predict the execution order of the following code that demonstrates
 * the JavaScript event loop, microtask queue, and macrotask queue.
 *
 * Key concepts:
 * - Synchronous code executes first
 * - Microtasks (Promise.then, queueMicrotask) have higher priority than macrotasks
 * - Macrotasks (setTimeout, setInterval) execute after microtasks
 * - Event loop processes all microtasks before moving to next macrotask
 */

console.log("Question 5: Event Loop - Micro/Macro Task Queue");
console.log("Predict the execution order (1-12):\n");

/*
TODO: Predict the execution order by numbering each console.log statement:

Expected execution order:
console.log("1. Start"); // Order: ___
setTimeout(() => console.log("2. Timeout 1"), 0); // Order: ___
Promise.resolve().then(() => console.log("3. Promise 1")); // Order: ___
console.log("4. Synchronous"); // Order: ___
setTimeout(() => console.log("5. Timeout 2"), 0); // Order: ___
Promise.resolve().then(() => {
  console.log("6. Promise 2"); // Order: ___
  return Promise.resolve();
}).then(() => console.log("7. Promise 3")); // Order: ___
console.log("8. End synchronous"); // Order: ___
queueMicrotask(() => console.log("9. Microtask")); // Order: ___
setTimeout(() => {
  console.log("10. Timeout 3"); // Order: ___
  Promise.resolve().then(() => console.log("11. Promise in timeout")); // Order: ___
}, 0);
Promise.resolve().then(() => console.log("12. Promise 4")); // Order: ___

Explanation of your reasoning:
1. Synchronous code execution order: 
2. Microtask queue processing: 
3. Macrotask queue processing: 
4. Nested microtasks in macrotasks: 
*/

// Uncomment to test your predictions:
// console.log("=== Testing Event Loop ===");
// console.log("1. Start");
// setTimeout(() => console.log("2. Timeout 1"), 0);
// Promise.resolve().then(() => console.log("3. Promise 1"));
// console.log("4. Synchronous");
// setTimeout(() => console.log("5. Timeout 2"), 0);
// Promise.resolve().then(() => {
//   console.log("6. Promise 2");
//   return Promise.resolve();
// }).then(() => console.log("7. Promise 3"));
// console.log("8. End synchronous");
// queueMicrotask(() => console.log("9. Microtask"));
// setTimeout(() => {
//   console.log("10. Timeout 3");
//   Promise.resolve().then(() => console.log("11. Promise in timeout"));
// }, 0);
// Promise.resolve().then(() => console.log("12. Promise 4"));

console.log("\n" + "=".repeat(50) + "\n");
