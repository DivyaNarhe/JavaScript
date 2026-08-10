// ============================================
// ARROW FUNCTIONS — PRACTICE
// ============================================


// ============================================
// 1. GREETING USING ARROW FUNCTION
// ============================================

// Convert a regular function into an arrow function.
//
// Regular function:
// function greet(name) {
//   return `Hello, ${name}!`;
// }

// Arrow function with implicit return.
// Since the function contains only one expression,
// curly braces and the `return` keyword are not required.

const greet = (name) => `Hello, ${name}!`;

console.log(greet("Divya"));
// Expected: "Hello, Divya!"


// ============================================
// 2. SQUARE OF A NUMBER
// ============================================

// Create an arrow function that accepts a number
// and returns its square.
//
// Implicit return is used because the function
// contains a single expression.

const square = (number) => number * number;

console.log(square(5));
// Expected: 25


// ============================================
// 3. CALCULATE SUM
// ============================================

// Create an arrow function that accepts two numbers
// and returns their sum.

const calculateSum = (a, b) => a + b;

console.log(calculateSum(2, 3));
// Expected: 5


// ============================================
// 4. CHECK IF NUMBER IS EVEN
// ============================================

// Use an arrow function to check whether a number
// is even.
//
// The modulo (%) operator returns the remainder.
// If the remainder is 0, the number is even.
//
// Note:
// The ternary operator is not required here because
// `number % 2 === 0` already returns true or false.

const isEven = (number) => number % 2 === 0;

console.log(isEven(12));
// Expected: true


// ============================================
// 5. FIND MAXIMUM OF TWO NUMBERS
// ============================================

// Use the ternary operator inside an arrow function
// to return the larger of two numbers.
//
// If `a` is greater than `b`, return `a`.
// Otherwise, return `b`.

const findMax = (a, b) => (a > b ? a : b);

console.log(findMax(20, 0));
// Expected: 20


// ============================================
// 6. GET STRING LENGTH
// ============================================

// Create an arrow function that accepts a string
// and returns the number of characters in the string.

const getStringLength = (string) => string.length;

console.log(getStringLength("Divya Narhe"));
// Expected: 11


// ============================================
// MAP METHOD WITH ARROW FUNCTION
// ============================================

// `map()` creates a new array by transforming
// every element of the original array.
//
// Here, each number is multiplied by 3.
//
// Original:
// [2, 4, 6, 8, 10]
//
// Result:
// [6, 12, 18, 24, 30]

const numbers = [2, 4, 6, 8, 10];

const multiply = numbers.map((number) => number * 3);

console.log(multiply);
// Expected: [6, 12, 18, 24, 30]


// ============================================
// FILTER METHOD WITH ARROW FUNCTION
// ============================================

// `filter()` creates a new array containing
// only the elements that satisfy the condition.
//
// Here, only numbers greater than 20 are kept.
//
// Original:
// [10, 15, 20, 25, 30, 35, 40]
//
// Result:
// [25, 30, 35, 40]

const newNumbers = [10, 15, 20, 25, 30, 35, 40];

const res = newNumbers.filter((number) => number > 20);

console.log(res);
// Expected: [25, 30, 35, 40]


// ============================================
// OBJECTS + ARROW FUNCTION + MAP
// ============================================

const books = [
  { title: "The Hobbit", pages: 310 },
  { title: "The Two Towers", pages: 352 },
  { title: "The Return of the King", pages: 416 },
];

// Create an arrow function that accepts an array
// of book objects and returns only the book titles.
//
// `map()` transforms each book object into its
// `title` property.

const getBookTitles = (books) => books.map((book) => book.title);

console.log(getBookTitles(books));
// Expected:
// ["The Hobbit", "The Two Towers", "The Return of the King"]


// ============================================
// TERNARY OPERATOR — PRACTICE
// ============================================


// ============================================
// 1. CHECK ADULT OR MINOR
// ============================================

// Ternary operator syntax:
//
// condition ? valueIfTrue : valueIfFalse
//
// If age is greater than 18, return "Adult".
// Otherwise, return "Minor".

const age = 25;

const result = age > 18 ? "Adult" : "Minor";

console.log(result);
// Expected: "Adult"


// ============================================
// 2. CHECK EVEN OR ODD
// ============================================

// Check whether the number is divisible by 2.
//
// If the remainder is 0 → "Even"
// Otherwise → "Odd"

const number = 17;

const evenOdd = number % 2 === 0 ? "Even" : "Odd";

console.log(evenOdd);
// Expected: "Odd"


// ============================================
// 3. CHECK POSITIVE OR NEGATIVE
// ============================================

// If the number is greater than or equal to 0,
// return "Positive".
// Otherwise, return "Negative".

const num = -10;

const posNeg = num >= 0 ? "Positive" : "Negative";

console.log(posNeg);
// Expected: "Negative"


// ============================================
// 4. CHECK PASS OR FAIL
// ============================================

// If marks are 40 or above → "Pass"
// If marks are below 40 → "Fail"

const marks = 72;

const resultStatus = marks >= 40 ? "Pass" : "Fail";

console.log(resultStatus);
// Expected: "Pass"


// ============================================
// 5. CHECK LOGIN STATUS
// ============================================

// If the user is logged in → "Welcome back!"
// Otherwise → "Please login."

const isLoggedIn = true;

const loginStatus = isLoggedIn
  ? "Welcome back!"
  : "Please login.";

console.log(loginStatus);
// Expected: "Welcome back!"