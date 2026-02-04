
// Exercise 1: Variables and Data Types

let name = "Utsav";
let age = 20;
let email = "utsav@example.com";

console.log("Name:", name);
console.log("Age:", age);
console.log("Email:", email);

console.log("---------------");

// ================================
// Exercise 2: Functions and Conditional Statements
// ================================
function isAdult(age) {
    if (age >= 18) {
        return "Adult";
    } else {
        return "Minor";
    }
}

console.log("Age 20:", isAdult(20));
console.log("Age 15:", isAdult(15));

console.log("---------------");

// ================================
// Exercise 3: Loop from 1 to 10
// ================================
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

console.log("---------------");

// ================================
// Exercise 4: Arrays and Loops
// ================================
let fruits = ["Apple", "Banana", "Mango", "Orange"];

for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

console.log("---------------");

// ================================
// Exercise 5: Even or Odd Function
// ================================
function isEven(number) {
    if (number % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}

console.log("10 is", isEven(10));
console.log("7 is", isEven(7));

console.log("---------------");

// ================================
// Exercise 6: Even or Odd (1 to 20)
// ================================
for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i + " is Even");
    } else {
        console.log(i + " is Odd");
    }
}

console.log("---------------");

// Exercise 7: Sum of Array

let numbers = [1, 2, 3, 4, 5];

function sumArray(array) {
    let sum = 0;
    for (let i = 0; i < array.length; i++) {
        sum += array[i];
    }
    return sum;
}

console.log("Sum of array:", sumArray(numbers));

console.log("---------------");


// Exercise 8: Multiplication Table (1 to 10)

for (let i = 1; i <= 10; i++) {
    for (let j = 1; j <= 10; j++) {
        console.log(i + " x " + j + " = " + (i * j));
    }
    console.log("---------------");
}
