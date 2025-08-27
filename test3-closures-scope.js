/**
 * TEST 3: Closures and Scope Assessment
 * Focus: Closures, lexical scope, variable hoisting, scope chain
 * Time Limit: 20 minutes
 *
 * Instructions: Analyze code behavior, implement closures, and demonstrate
 * understanding of JavaScript's scoping rules. Run: node test3-closures-scope.js
 */

console.log("=== TEST 3: Closures and Scope ===\n");

// QUESTION 1: Scope Analysis and Prediction (15 points)
/**
 * Analyze the following code snippets and predict their output.
 * Explain WHY each output occurs, focusing on scope rules.
 * Then uncomment and run the code to verify your predictions.
 */

console.log("Question 1: Scope Analysis");
console.log("Predict the output for each snippet:\n");

// Snippet 1A: Variable Hoisting and Let/Const
console.log("Snippet 1A - Hoisting Behavior:");
/*
TODO: Predict the output and explain why:
Your prediction: 
Your explanation: 

*/
function hoistingTest() {
  console.log("Before declarations:");
  console.log("a:", typeof a);
  console.log("b:", typeof b);
  console.log("c:", typeof c);

  var a = 1;
  let b = 2;
  const c = 3;

  console.log("After declarations:");
  console.log("a:", a);
  console.log("b:", b);
  console.log("c:", c);
}

// Uncomment to test:
// try { hoistingTest(); } catch(e) { console.log("Error:", e.message); }

console.log("\n" + "-".repeat(30) + "\n");

// Snippet 1B: Block Scope vs Function Scope
console.log("Snippet 1B - Block vs Function Scope:");
/*
TODO: Predict the output and explain why:
Your prediction: 
Your explanation: 

*/
function scopeTest() {
  var x = "outer";
  let y = "outer";

  if (true) {
    var x = "inner";
    let y = "inner";
    console.log("Inside block - x:", x, "y:", y);
  }

  console.log("Outside block - x:", x, "y:", y);

  for (var i = 0; i < 2; i++) {
    // loop content
  }

  for (let j = 0; j < 2; j++) {
    // loop content
  }

  console.log("After loops - i:", typeof i !== "undefined" ? i : "undefined");
  console.log("After loops - j:", typeof j !== "undefined" ? j : "undefined");
}

// Uncomment to test:
// scopeTest();

console.log("\n" + "-".repeat(30) + "\n");

// Snippet 1C: Closure Behavior in Loops
console.log("Snippet 1C - Closure in Loops:");
/*
TODO: Predict the output and explain why:
Your prediction: 
Your explanation: 

*/
function closureLoopTest() {
  var functions = [];

  // Loop with var
  for (var i = 0; i < 3; i++) {
    functions.push(function () {
      console.log("var loop - i:", i);
    });
  }

  // Loop with let
  for (let j = 0; j < 3; j++) {
    functions.push(function () {
      console.log("let loop - j:", j);
    });
  }

  console.log("Executing functions:");
  functions.forEach((fn) => fn());
}

// Uncomment to test:
// closureLoopTest();

console.log("\n" + "=".repeat(50) + "\n");
