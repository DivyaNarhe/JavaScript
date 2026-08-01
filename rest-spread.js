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

const book = getBook(1);
book;

// Rest operator (...)
// Collects the remaining elements into a new array.
// Rest must always be the last element in array destructuring.

const genres = book.genres
const [primaryGenres, secondaryGenres, ...otherGenres] = genres;
console.log(primaryGenres, secondaryGenres, otherGenres);
// primaryGenres -> first item
// secondaryGenres -> second item
// otherGenres -> remaining items (array)


// Spread operator (...)
// Expands (unpacks) elements of an array or properties of an object.
// Spread can be used anywhere inside an array.

// const newGenres = [ " epic" , ...genres];
const newGenres = [ ...genres ,"epic"];
newGenres


// Rest operator with objects
// Collects the remaining object properties into a new object.

const translations = book.translations;
const { spanish, ...otherTranslation} = translations;
console.log( spanish, otherTranslation);

// Spread operator copies all properties into a new object.
// Here we also add a new property.

const newTranslation = { ...translations, Hindi: "अंगूठियों का मालिक"};
newTranslation


// Copy the existing object and override the pages property.
const updateBook = {
    ...book,
    pages: 10
}
console.log( updateBook)
console.log( updateBook.pages)


// Spread creates a new object.
// The original object is not modified. [This is one of React's core ideas (immutability).]
console.log(book.pages);
console.log(updateBook.pages);

// Merge multiple objects using the spread operator (...)
// Properties from both objects are copied into a new object.

const combineObj = {
  ...book.translations,
  ...book.reviews
}
combineObj
console.log (combineObj);

// If both objects have the same property name, the value from the later object overrides the earlier one.
const obj1 = {
    name: "Divya",
    city: "ABC",
};

const obj2 = {
    city: "XYZ",
};

const merged = {
    ...obj1,
    ...obj2,
};

console.log(merged);