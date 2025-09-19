// 1. Loop to print numbers from 1 to 10
console.log("1. Print numbers from 1 to 10:");
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// 2. Function to return the sum of an array
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}
console.log("\n2. Sum of [1, 2, 3, 4]:", sumArray([1, 2, 3, 4]));

// 3. Function to find the largest number in an array
function findLargest(arr) {
  return Math.max(...arr);
}
console.log("\n3. Largest in [5, 9, 2, 15, 7]:", findLargest([5, 9, 2, 15, 7]));

// 4. Function that checks if a number is even or odd
function isEvenOrOdd(num) {
  return num % 2 === 0 ? 'Even' : 'Odd';
}
console.log("\n4. Check if 7 is even or odd:", isEvenOrOdd(7));
console.log("4. Check if 8 is even or odd:", isEvenOrOdd(8));

// 5. Function to reverse a string
function reverseString(str) {
  return str.split('').reverse().join('');
}
console.log("\n5. Reverse of 'hello':", reverseString("hello"));

// 6. Merge two arrays using the spread operator
const a = [1, 2];
const b = [3, 4];
const merged = [...a, ...b];
console.log("\n6. Merged array:", merged);

// 7. Use ES6 filter to return even numbers from an array
const numbers = [1, 2, 3, 4, 5, 6];
const evenNumbers = numbers.filter(num => num % 2 === 0);
console.log("\n7. Even numbers:", evenNumbers);

// 8. Rewrite using template literals
const name = "Alice";
const msg = `Hello ${name}, welcome!`;
console.log("\n8. Template literal message:", msg);

// 9. Arrow function version of greet
const greet = name => `Hello, ${name}`;
console.log("\n9. Greet using arrow function:", greet("Bob"));
