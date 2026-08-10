// ========================================
// ARRAY MAP() METHOD
// ========================================

// map() is used to create a NEW array by applying
// a function to every element of the original array.

// Syntax:
// array.map((element) => {
//     return newValue;
// });

const data = [
  {
    id: 1,
    title: "The Lord of the Rings",
    publicationDate: "1954-07-29",
    author: "J. R. R. Tolkien",
    genres: [
      "fantasy",
      "high-fantasy",
      "adventure",
      "fiction",
      "novels",
      "literature",
    ],
    hasMovieAdaptation: true,
    pages: 1216,
    translations: {
      spanish: "El señor de los anillos",
      chinese: "魔戒",
      french: "Le Seigneur des anneaux",
    },
    reviews: {
      goodreads: {
        rating: 4.52,
        ratingsCount: 630994,
        reviewsCount: 13417,
      },
      librarything: {
        rating: 4.53,
        ratingsCount: 47166,
        reviewsCount: 452,
      },
    },
  },
  {
    id: 2,
    title: "The Cyberiad",
    publicationDate: "1965-01-01",
    author: "Stanislaw Lem",
    genres: [
      "science fiction",
      "humor",
      "speculative fiction",
      "short stories",
      "fantasy",
    ],
    hasMovieAdaptation: false,
    pages: 295,
    translations: {},
    reviews: {
      goodreads: {
        rating: 4.16,
        ratingsCount: 11663,
        reviewsCount: 812,
      },
      librarything: {
        rating: 4.13,
        ratingsCount: 2434,
        reviewsCount: 0,
      },
    },
  },
  {
    id: 3,
    title: "Dune",
    publicationDate: "1965-01-01",
    author: "Frank Herbert",
    genres: ["science fiction", "novel", "adventure"],
    hasMovieAdaptation: true,
    pages: 658,
    translations: {
      spanish: "",
    },
    reviews: {
      goodreads: {
        rating: 4.25,
        ratingsCount: 1142893,
        reviewsCount: 49701,
      },
    },
  },
  {
    id: 4,
    title: "Harry Potter and the Philosopher's Stone",
    publicationDate: "1997-06-26",
    author: "J. K. Rowling",
    genres: ["fantasy", "adventure"],
    hasMovieAdaptation: true,
    pages: 223,
    translations: {
      spanish: "Harry Potter y la piedra filosofal",
      korean: "해리 포터와 마법사의 돌",
      bengali: "হ্যারি পটার এন্ড দ্য ফিলোসফার্স স্টোন",
      portuguese: "Harry Potter e a Pedra Filosofal",
    },
    reviews: {
      goodreads: {
        rating: 4.47,
        ratingsCount: 8910059,
        reviewsCount: 140625,
      },
      librarything: {
        rating: 4.29,
        ratingsCount: 120941,
        reviewsCount: 1960,
      },
    },
  },
  {
    id: 5,
    title: "A Game of Thrones",
    publicationDate: "1996-08-01",
    author: "George R. R. Martin",
    genres: ["fantasy", "high-fantasy", "novel", "fantasy fiction"],
    hasMovieAdaptation: true,
    pages: 835,
    translations: {
      korean: "왕좌의 게임",
      polish: "Gra o tron",
      portuguese: "A Guerra dos Tronos",
      spanish: "Juego de tronos",
    },
    reviews: {
      goodreads: {
        rating: 4.44,
        ratingsCount: 2295233,
        reviewsCount: 59058,
      },
      librarything: {
        rating: 4.36,
        ratingsCount: 38358,
        reviewsCount: 1095,
      },
    },
  },
];

function getBooks() {
  return data;
}

function getBook(id) {
  return data.find((d) => d.id === id);
}

const book = getBooks();

// ========================================
// 1. BASIC MAP() EXAMPLE
// ========================================

// map() can be used to perform an operation
// on every element of an array.

// Here, each number is multiplied by 2.
// map() returns a NEW array with the updated values.

const n= [10,20, 30, 40 ].map((el)=> el*2);
console.log( n);

// ========================================
// 2. GET A SPECIFIC PROPERTY FROM OBJECTS
// ========================================

// map() is very useful when working with an array
// of objects.

// Here, we are extracting only the "title"
// property from every book object.
const titles = book.map((book)=> book.title);
console.log(titles);

// ========================================
// 3. RETURN MULTIPLE VALUES FROM map()
// ========================================

// map() can return a NEW object for every element.

// Here, instead of returning the complete book object,
// we create a new object containing only the information
// we need: title, author, and publicationDate.
const essentialInfo = book.map((book)=> { 
    return{

        title: book.title,
        author: book.author,
        publicationDate : book.publicationDate
    }
});
// ========================================
// 4. IMPLICIT RETURN WITH ARROW FUNCTION
// ========================================

// When an arrow function contains only one expression,
// we can remove the curly braces and "return" keyword.

// IMPORTANT:
// When returning an object directly, wrap the object
// in parentheses ().

// const essentialInfo = book.map((book)=> (
//     {   
//         title: book.title,
//         author: book.author,
//     }
// ));
console.log(essentialInfo);