// =====================================================
// FILTER METHOD
// =====================================================

// filter() creates a NEW array containing only the elements
// that satisfy the given condition.

// Syntax:
// const newArray = array.filter((element) => condition);

// If the condition returns:
// true  → element is included in the new array
// false → element is excluded from the new array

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


const books = getBooks();

// =====================================================
// 1. Filter books based on the number of pages
// =====================================================

// filter() creates a NEW array containing only the books
// that satisfy the given condition.
//
// Here, we keep only books having more than 500 pages.

// const longBook = books.filter((book)=> book.pages > 500);
// console.log(longBook);

// =====================================================
// 2. Use filter() + map()
// =====================================================

// First, filter() selects books having more than 500 pages.
// Then, map() creates a new object containing only the
// title and pages properties of those filtered books.
//
// filter()  → selects elements
// map()     → transforms elements
const longBook = books.filter((book)=> book.pages > 500).map((book) => ({title: book.title,
    pages: book.pages
}));
console.log(longBook);

// =====================================================
// 3. Filter books with more than 500 pages AND
//    a movie adaptation
// =====================================================

// We can chain multiple filter() methods.
//
// First filter:
//   Select books having more than 500 pages.
//
// Second filter:
//   From those books, select only books that
//   have a movie adaptation.
//
// Each filter() returns a new array.
const longBookWithMovie = books
    .filter((books) => books.pages > 500)
    .filter((books) =>books.hasMovieAdaptation );

longBookWithMovie;


// =====================================================
// 4. Filter books by a value inside an array
// =====================================================

// genres is an array inside each book object.
//
// includes() checks whether the "adventure" genre
// exists inside the genres array.
//
// filter() then keeps only books that contain
// "adventure" in their genres.
const adventureBook = books.filter((book) => book.genres.includes('adventure'))
.map((book)=> book.title);

// map() is used after filter() to return only
// the titles of the matching books.
console.log(adventureBook)