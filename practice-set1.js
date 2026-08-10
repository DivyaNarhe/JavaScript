// Array destructuring
const colors = ["red", "green", "blue"];
const [ firstColor, secondColor, thirdColor ] = colors;
console.log( firstColor, secondColor, thirdColor);

// Skip Array Elements.
const fruits = ["Apple", "Banana", "Mango", "Orange"];
const [ firstFruit, , thirdFruit ]= fruits;
console.log( firstFruit, thirdFruit)


// Default Values
const numbers = [10];

const [ firsValue , secondValue='20', thirdValue= '30' ]= numbers;
console.log( firsValue, secondValue, thirdValue);

// 4. Object Destructuring

const user = {
  name: "Divya",
  age: 26,
  city: "Pune"
};

const { name, age, city }= user;
console.log( name , age, city);

// Rename Variables
const { name: userName, age: userAge} = user;
console.log( userName, userAge)

// Nested Object Destructuring
const employee = {
  uname: "Rahul",
  address: {
    userCity: "Pune",
    country: "India"
  }
};

const { uname , address } = employee;
const { userCity , country }= address;
console.log ( uname, userCity, country)

// Array Spread
const newFruits = ["Apple", "Banana"];
const vegetables = ["Carrot", "Potato"];

const combine = [ ...newFruits, ...vegetables];
console.log( combine)

const num = [1, 2, 3];
const newNum = [ ...num, 4,5,6,7];
console.log( newNum);
console.log( num);

// 9. Copy an Array
const original = ["HTML", "CSS", "JavaScript"];
const techStack = [...original, "React"];
console.log(techStack);
console.log(original);

const n = [10, 20, 30, 40, 50];
const [ firstNum, ...restNum] = n;
console.log( firstNum, restNum)

// object spread
const olduser = {
  name: "Diya",
  age: 26
};

const newUser = { ...olduser, profession: "Devloper"}
console.log(newUser);

const updateUser ={ ...olduser, age : 27};
console.log( updateUser );

const freshUser = {
  usrname: "Divya",
  age: 26,
  city: "Pune",
  profession: "Developer"
};

const { usrname , ...otherDetails } = freshUser;
console.log (otherDetails);

// Template Literal

const myName = "Divya";
const myAge = 26;

const sentence =`My name is ${myName} and I am ${myAge} years old.`
sentence

const price = 500;
const quantity = 3;

const sen = `Total price is ₹${price * quantity}`
sen

const info = `
Name: Divya 
Role: WP Devloper
Location: India
Exp: 4 years`;
info

// 17. Destructuring + Template Literals
const userInfo = {
  iname: "Divya",
  role: "WordPress Developer",
  ucity: "Pune"
};
const { iname , role, ucity } = userInfo;
const details = ` ${iname} is a ${role} from ${ucity} `;
details