
// Challenge 2
let age = 25;
let result = age >= 18 ? "Eligible for booking" : "Not eligible for booking";
console.log(result);

// Challenge 3
let username = "";
let password = "";
let message = (username && password) 
              ? "Login successful"
              : "Both filds are required";
console.log(message);


// find the largest number from given three numbers
let a = 5, b = 2, c = 12;

let largestNumber = a > b ? (a > c ? a : c) : (b > c ? b : c);
console.log("LargestNumber = " + largestNumber);