/**
 * TEST 2: Problem-Solving Assessment
 * Focus: Practical scenarios, algorithm thinking, debugging
 * Time Limit: 20 minutes
 *
 * Instructions: Solve the real-world problems below. Focus on logic, efficiency,
 * and handling edge cases. Test your solutions by running: node test2-problem-solving.js
 */

console.log("=== TEST 2: Problem-Solving ===\n");

// QUESTION 1: Library Book Management System (15 points)
/**
 * Create a LibraryManager object that manages books.
 * Each book has: { id, title, author }
 *
 * Implement methods:
 * - addBook(title, author)
 * - getBooks()
 * - getBooksByAuthor(author)
 */
function createLibraryManager() {
  // Private variables (closure)
  const books = [];
  let nextId = 1;

  // Return object with methods
  return {
    addBook: function (title, author) {
      // TODO: Add book with validation
      // Validate: title and author not empty, generate unique ID
      // Your code here
    },

    getBooks: function () {
      // TODO: Return all books
      // Your code here
    },

    getBooksByAuthor: function (author) {
      // TODO: Return books by specific author
      // Your code here
    },
  };
}

// Test cases for Question 1
console.log("Question 1 Tests:");
const library = createLibraryManager();

console.log("Adding books...");
console.log(library.addBook("1984", "George Orwell"));
console.log(library.addBook("To Kill a Mockingbird", "Harper Lee"));
console.log(library.addBook("Animal Farm", "George Orwell"));

console.log("All books:", library.getBooks());
console.log("George Orwell books:", library.getBooksByAuthor("George Orwell"));

console.log("\n" + "=".repeat(50) + "\n");
