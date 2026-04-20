/* // Create a variable for each of the following: your favorite color, your height in centimeters, and whether you like pizza. Use appropriate variable declarations (let, const, or var). Try logging it using console.log

let favoriteColor = "gray";
const myHeight = 177;
var likePizza = true;

console.log(favoriteColor, myHeight, likePizza); */

//----------------------------------------------------------------

// FUNCTIONS

/* // Assignment 1

// Write a function sum that finds the sum of two numbers.
// Side quest - Try passing in a string instead of a number and see what happens?

function sumOfTwoNumbers(num1, num2) {
  return num1 + num2;
}

console.log(sumOfTwoNumbers(2, 3)); // output: 5
console.log(sumOfTwoNumbers("2", "3")); // output: 23 */

/* // Assignment 2

// Write a function called canVote that returns true or false if the age of a user is >= 18

function canVote(age) {
  if (age >= 18) {
    return "You can vote";
  } else {
    return "You cannot vote";
  }
}

console.log(canVote(17));
console.log(canVote(18));
console.log(canVote(19));
 */
//---------------------------------------------------------------------------

/* // if else statement | conditionals

// Assignment

// Write an if/else statement that checks if a number is even or odd. If it's even, print "The number is even." Otherwise, print "The number is odd."

let number = 6;

if (number % 2 == 0) {
  console.log("The number is even.");
} else {
  console.log("The number is odd.");
}
 */
//---------------------------------------------------------------------------

/* // LOOPs

// Write a function called sum that finds the sum from 1 to a number

function sum(n) {
  let ans = 0;
  for (let i = 1; i <= n; i++) {
    ans += i;
  }
  return ans;
}

console.log(sum(5)); */

//---------------------------------------------------------------------------

// OBJECT

/* // Assignment 1

// Write a function that takes a user as an input and greets them with their name and age

const user = {
  fullName: "Subodh Kamal",
  age: 21,
};

function greet(user) {
  return `Good Morning ${user.fullName}.`;
}

console.log(greet(user)); */

/* // Assignment 2

// Write a function that takes a new object as input which has name , age  and gender and greets the user with their gender (Hi Mr/Mrs/Others harkirat, your age is 21)


function greetUser(user) {
  let title;
  
  if (user.gender === "male") {
    title = "Mr";
  } else if (user.gender === "female") {
    title = "Mrs";
  } else {
    title = "Others";
  }
  
  return `Hi ${title} ${user.name}, your age is ${user.age}`;
}

console.log(greetUser(user1));

const user1 = {
  name: "Subodh",
  age: 21,
  gender: "male"
}; */

/* // Using ternary operator

function greetUser({ name, age, gender }) {
  const title =
  gender === "male" ? "Mr" : gender === "female" ? "Mrs" : "Others";
  
  return `Hi ${title} ${name}, your age is ${age}`;
  } */

// Assignment 3

// Also tell the user if they are legal to vote or not

function isLegalToVote(user) {
  if (user.age >= 18) {
    return `${user.name} is allowed to vote`;
  } else {
    return `${user.name} is not allowed to vote`;
  }
}

let users = [
  { name: "Subodh", age: 21 },
  { name: "Aarav", age: 3 },
  { name: "Anurag", age: 25 },
];

for (let i = 0; i < users.length; i++) {
  console.log(isLegalToVote(users[i]));
}

// Watch at timeline 01 hour 30 mins for more complex codes