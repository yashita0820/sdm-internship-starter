
// JAVASCRIPT ESSENTIALS
// Part 1: ES6 Exercises

// Exercise 1: Use let and const
const studentName = "Yashita";
let studentAge = 21;

console.log("Name:", studentName);
console.log("Age:", studentAge);


// Exercise 2: Template Literals
const name = "Yashita";
const course = "Computer Science";

const introduction = `Hello, my name is ${name} and I study ${course}.`;

console.log(introduction);


// Exercise 3: Arrow Functions
const addNumbers = (a, b) => a + b;

console.log("Sum:", addNumbers(10, 20));



// Exercise 4: Destructuring
const studentDetails = {
    name: "Yashita",
    course: "BTech CSE",
    semester: 5
};

const {
    name: extractedName,
    course: studentCourse,
    semester
} = studentDetails;

console.log(extractedName);
console.log(studentCourse);
console.log(semester);

// =================================
// PART 2: ARRAY METHODS
// =================================

// Exercise 5: map()
// Double every number in an array

const numbers = [2, 4, 6, 8, 10];

const doubledNumbers = numbers.map(num => num * 2);

console.log("Doubled numbers:", doubledNumbers);


// Exercise 6: filter()
// Get numbers greater than 10

const values = [5, 12, 8, 20, 15, 3];

const filteredValues = values.filter(num => num > 10);

console.log("Numbers greater than 10:", filteredValues);


// Exercise 7: reduce()
// Calculate the total of all numbers

const prices = [100, 200, 150, 50];

const totalPrice = prices.reduce((total, price) => total + price, 0);

console.log("Total price:", totalPrice);


// Exercise 8: find()
// Find the first student who scored above 80

const scores = [65, 72, 91, 85, 78];

const firstHighScore = scores.find(score => score > 80);

console.log("First score above 80:", firstHighScore);

// =================================
// PART 3: CLOSURES
// =================================

// Exercise 9: Basic Closure
// Remember a variable from the outer function

function createMessage() {
    const message = "Hello from a closure!";

    return function() {
        console.log(message);
    };
}

const showMessage = createMessage();
showMessage();


// Exercise 10: Counter using Closure
// Keep track of a count between function calls

function createCounter() {
    let count = 0;

    return function() {
        count++;
        return count;
    };
}

const counter = createCounter();

console.log("Counter:", counter());
console.log("Counter:", counter());
console.log("Counter:", counter());


// Exercise 11: Private Variable
// Access a private balance through returned functions

function createBankAccount() {
    let balance = 1000;

    return {
        deposit: function(amount) {
            balance += amount;
            return balance;
        },

        getBalance: function() {
            return balance;
        }
    };
}

const account = createBankAccount();

account.deposit(500);
console.log("Bank balance:", account.getBalance());


// Exercise 12: Function Factory
// Create reusable functions using closures

function multiplyBy(number) {
    return function(value) {
        return value * number;
    };
}

const double = multiplyBy(2);
const triple = multiplyBy(3);

console.log("Double:", double(5));
console.log("Triple:", triple(5));
