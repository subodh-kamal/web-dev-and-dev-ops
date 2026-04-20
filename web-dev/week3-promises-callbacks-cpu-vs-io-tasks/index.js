/* const fs = require("fs");
const { blob } = require("stream/consumers");

const contents = fs.readFileSync("a.txt", "utf-8");
console.log(contents);

// Concept of Higher Order Function and Callback Function
// For eg;

function sum(a, b) {
  return a + b;
}

function sub(a, b) {
  return a - b;
}

function doArithmetic(a, b, fn) {
  return fn(a, b);
}

const ans1 = doArithmetic(2, 3, sum);
const ans2 = doArithmetic(2, 3, sub);

console.log(ans1, ans2);

// Reading file asynchronously
fs.readFile("b.txt", "utf-8", (err, data) => {
  if (err) {
    console.log(err);
  } else {
    console.log(data);
  }
}); */

//--------------------------------------------------------------------

/* const a = 1;
const b = 2;

console.log(a);
console.log(b);

// Wait for 1 second

setTimeout(() => {
  console.log(a + b);
}, 1000); */

//----------------------------------------------------------------------

// Stop watch

/* let x = 0;

setInterval(() => {
  console.log(x);
  x += 1;
}, 1000); */

