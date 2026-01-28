// ===================================
// Step 2: for Loop (Simple Counting)
// ===================================

// Teacher printing roll numbers from 1 to 5
console.log("Roll Numbers:");

for (let i = 1; i <= 5; i++) {
    console.log(i);
}
// for loop runs from 1 to 5 and prints each number


// ===================================
// Step 3: while Loop (Simple Condition)
// ===================================

// Shop selling items until stock finishes
let item = 1;

console.log("Items Sold:");

while (item <= 3) {
    console.log("Item number:", item);
    item++;
}
// while loop runs as long as condition is true


// ===================================
// Step 4: do-while Loop (Run at Least Once)
// ===================================

// Correct PIN example
let correctPin = "1234";
let userPin;

do {
    userPin = prompt("Enter your PIN:");
} while (userPin !== correctPin);

alert("PIN correct! Access granted.");
// do-while runs at least once even if condition is false


// ===================================
// Step 5: Loop with User Input
// ===================================

// Asking user how many times to print Hello
let times = prompt("How many times do you want to print Hello?");

for (let i = 1; i <= times; i++) {
    console.log("Hello");
}
// Prints "Hello" as many times as user entered


// ===================================
// Bonus Tasks (Optional)
// ===================================

// Print numbers from 10 to 1
console.log("Numbers from 10 to 1:");

for (let i = 10; i >= 1; i--) {
    console.log(i);
}

// Print even numbers from 1 to 10
console.log("Even numbers from 1 to 10:");

for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}
