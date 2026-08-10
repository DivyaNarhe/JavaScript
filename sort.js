// ============================================
// SORT METHOD
// ============================================

// Syntax:
// array.sort((a, b) => {
//   return sortingCondition;
// });

// The sort() method sorts the elements of an array
// in place and returns the sorted array.
//
// IMPORTANT:
// sort() mutates (changes) the original array.
//
// For numbers, always provide a compare function:
// Ascending  → (a, b) => a - b
// Descending → (a, b) => b - a
//
// Without a compare function, sort() converts elements
// to strings and sorts them lexicographically
// (dictionary-style).


// ============================================
// 1. SORT NUMBERS IN ASCENDING ORDER
// ============================================

const numbers = [45, 12, 89, 23, 7, 34];

// a - b:
// Negative result → a comes before b
// Positive result → b comes before a
//
// This sorts numbers from smallest to largest.

const asc = numbers.sort((a,b) => a-b);
console.log(asc);
numbers
// [7, 12, 23, 34, 45, 89]

// ============================================
// 1. SORT NUMBERS IN ASCENDING ORDER BY 
// ============================================
// Create a copy of the original array using slice()
// and sort the copied array in ascending order.
// The original `numbers` array remains unchanged.
//
// const asc = numbers.slice().sort((a, b) => a - b);


// Create a shallow copy of the original array using
// the spread operator (...) and sort the copied array
// in ascending order.
// The original `numbers` array remains unchanged.
//
// const asc = [...numbers].sort((a, b) => a - b);


// const asc = numbers.slice().sort((a, b) => a - b);  //Slice method
// const asc = [...numbers].sort((a, b) => a - b);      // Spread Method


// ============================================
// 2. SORT NUMBERS IN DESCENDING ORDER
// ============================================

// b - a:
// Positive/negative result reverses the order
// and sorts numbers from largest to smallest.
//
// NOTE:
// sort() mutates the original `numbers` array.
// Therefore, `numbers` is already sorted in ascending
// order above, and this call sorts the same array again.

const desc = numbers.sort((a, b) => b - a);

console.log(desc);
// [89, 45, 34, 23, 12, 7]


// ============================================
// 3. SORT STRINGS ALPHABETICALLY
// ============================================

const fruits = ["Mango", "Apple", "Orange", "Banana", "Grapes"];

// For strings, sort() can be used without a compare function.
//
// By default, strings are sorted lexicographically
// (dictionary-style).

console.log(fruits.sort());
// ["Apple", "Banana", "Grapes", "Mango", "Orange"]


// ============================================
// 4. SORT STRINGS IN DESCENDING ALPHABETICAL ORDER
// ============================================

// localeCompare() compares two strings alphabetically.
//
// b.localeCompare(a) reverses the comparison,
// resulting in descending alphabetical order.

fruits.sort((a, b) => b.localeCompare(a));

console.log(fruits);
// ["Orange", "Mango", "Grapes", "Banana", "Apple"]


// ============================================
// 5. SORT STRINGS BY LENGTH
// ============================================

const lengthFruits = ["Watermelon", "Apple", "Kiwi", "Banana", "Fig"];

// Sort the fruits from shortest name to longest name.
//
// a.length - b.length:
// Negative → shorter string comes first
// Positive → longer string comes first

const res = lengthFruits.sort((a, b) => a.length - b.length);

console.log(res);
// ["Fig", "Kiwi", "Apple", "Banana", "Watermelon"]


// ============================================
// 6. SORT OBJECTS BY NUMBER OF PAGES
// ============================================

const books = [
  { title: "The Hobbit", pages: 310 },
  { title: "The Fellowship of the Ring", pages: 423 },
  { title: "The Two Towers", pages: 352 },
  { title: "The Return of the King", pages: 416 },
];

// Sort books by number of pages
// from smallest to largest.
//
// Access the `pages` property of each object
// and compare the values numerically.

const sortByPages = books.sort((a, b) => a.pages - b.pages);

console.log(sortByPages);
// [
//   { title: "The Hobbit", pages: 310 },
//   { title: "The Two Towers", pages: 352 },
//   { title: "The Return of the King", pages: 416 },
//   { title: "The Fellowship of the Ring", pages: 423 }
// ]


// ============================================
// 7. SORT OBJECTS BY RATING
// ============================================

const movies = [
  { title: "Inception", rating: 8.8 },
  { title: "Interstellar", rating: 8.7 },
  { title: "The Dark Knight", rating: 9.0 },
  { title: "Avatar", rating: 7.8 },
  { title: "Gladiator", rating: 8.5 },
];

// Sort movies from highest rating to lowest rating.
//
// b.rating - a.rating:
// This reverses the normal ascending comparison
// and places the highest rating first.

const movieRating = movies.sort((a, b) => b.rating - a.rating);

console.log(movieRating);
// [
//   { title: "The Dark Knight", rating: 9.0 },
//   { title: "Inception", rating: 8.8 },
//   { title: "Interstellar", rating: 8.7 },
//   { title: "Gladiator", rating: 8.5 },
//   { title: "Avatar", rating: 7.8 }
// ]


// ============================================
// 8. SORT OBJECTS BY PUBLICATION YEAR
// ============================================

const bookList = [
  { title: "Book A", year: 2015 },
  { title: "Book B", year: 1998 },
  { title: "Book C", year: 2020 },
  { title: "Book D", year: 2005 },
  { title: "Book E", year: 1987 },
];

// Sort books from the oldest publication year
// to the newest publication year.
//
// a.year - b.year sorts the years
// from smallest to largest.

const sortByYear = bookList.sort((a, b) => a.year - b.year);

console.log(sortByYear);
// [
//   { title: "Book E", year: 1987 },
//   { title: "Book B", year: 1998 },
//   { title: "Book D", year: 2005 },
//   { title: "Book A", year: 2015 },
//   { title: "Book C", year: 2020 }
// ]


// ============================================
// 9. SORT OBJECTS BY PRICE
// ============================================

const products = [
  { name: "Laptop", price: 75000 },
  { name: "Mouse", price: 1200 },
  { name: "Keyboard", price: 2500 },
  { name: "Monitor", price: 18000 },
  { name: "Headphones", price: 4500 },
];

// Sort products from most expensive
// to least expensive.
//
// b.price - a.price reverses the comparison
// so the highest price comes first.

const productByPrice = products.sort((a, b) => b.price - a.price);

console.log(productByPrice);
// [
//   { name: "Laptop", price: 75000 },
//   { name: "Monitor", price: 18000 },
//   { name: "Headphones", price: 4500 },
//   { name: "Keyboard", price: 2500 },
//   { name: "Mouse", price: 1200 }
// ]
