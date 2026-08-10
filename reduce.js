// ============================================ 
// REDUCE METHOD
// ============================================

// Syntax: 
// array.reduce((accumulator, currentValue) => { 
// return updatedAccumulator; 
// }, initialValue);

// The reduce() method executes a callback function 
// for each element in the array and reduces the array 
// to a single final value. 
// accumulator → stores the result from the previous iteration // currentValue → the current array element 
// initialValue → starting value of the accumulator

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

// ============================================ 
// REDUCE EXAMPLE 
// Calculate the total number of pages 
// ============================================ 
// reduce() can be used when we want to convert 
// an entire array into ONE final value. 
// acc → accumulator that stores the running total 
// book → current book object 
// 0 → initial value of the accumulator
const pagesAllBooks = books.reduce((acc, book) => acc + book.pages, 0);
pagesAllBooks;

const bookLength = books.length;
bookLength

// ============================================ 
// EXAMPLE 3: CALCULATE AVERAGE NUMBER OF PAGES 
// ============================================ 
// To calculate the average number of pages: 
//  Average = Total pages / Number of books 
//  pagesAllBooks → total pages calculated using reduce()
//  bookLength → total number of books in the array

const avgNumOfPages = pagesAllBooks / bookLength;
avgNumOfPages

// ============================================ 
// EXAMPLE 4: COUNT BOOKS WITH MOVIE ADAPTATIONS
// ============================================ 
// reduce() can also be used to count how many
//  elements satisfy a particular condition.
//  In this example: 
// acc → stores the number of books with movie adaptations 
//  book → represents the current book 
//  0 → initial count 
//  Ternary operator: 
//  true → increase the accumulator by 1
const bookHasMovieadaptation = books.reduce(
    (acc, book) => book.hasMovieAdaptation ? acc + 1 : acc, 0);

bookHasMovieadaptation
// ============================================
//  EXAMPLE 5: COUNT BOOKS BY AUTHOR 
// ============================================ 
// reduce() does not always have to return a number. 
//  It can also reduce an array into an object. 
//  In this example: 
//  acc → an object that stores author names and counts 
//  book → represents the current book 
//  {} → initial value is an empty object 
//  The author name is used as the object key. 
//  If the author already exists: 
//  increase the existing count by 1 
// If the author does not exist:
// create the author with a count of 1

// const booksTitleAuthor = books.reduce((acc, book) => {
//   if (acc[book.author]) {
//     acc[book.author] = acc[book.author] + 1;
//   } else {
//     acc[book.author] = 1;
//   }

//   return acc;
// }, {});

// console.log(booksTitleAuthor);

const bookTitleAuthor = books.reduce((acc, book) => {
    acc[book.author] = acc[book.author] ? acc[book.author] + 1 : 1;
    return acc;
}, {});
console.log(bookTitleAuthor)