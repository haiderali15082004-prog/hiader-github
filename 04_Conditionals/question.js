// 1. Give the choice to the user to select theme color and set the selected theme color and console it.
/*let color = `white`;
let theme = prompt("Choose your theme color (light, dark, pink, green) : ");
if(theme === `light`) {
  color = `white`
} else if (theme === `dark`) {
  color = `black`;
} else if (theme === `pink`) {
  color = `pink`;
} else if (theme === `green`) {
  color = `green`;
}

if(theme !== `light` && theme !== `dark` && theme !== `pink` && theme !== `green`) {
  console.log("Invalid theme selection");
} else {
  console.log(`Your selected theme is ${theme} and color is ${color} respectively!`);
} */

// 2. Find the smallest of three numbers.Numbers are given by the user
/*let num1 = Number(prompt("Enter the first number"));
let num2 = Number(prompt("Enter the second number"));
let num3 = Number(prompt("Enter the third number"));

console.log(num1,num2,num3);
if(num1 < num2 && num1 < num3) {
  console.log(`${num1} is smallest`);
// } else if (num2 < num1 && num2 < num3) {
} else if (num2 < num3) {
  console.log(`${num2} is smallest`);
} else {
  console.log(`${num3} is smallest`);
} */

// 3.Write a program to manage Role-Base Access control
/*let userRole = "admin";
switch(userRole) {
  case "admin" :
    console.log("full access");
    break;
  case "editor" :
    console.log("editor access");
    break;
  case "viewer" :  
    console.log("can only view");
    break;
  default :
    console.log("Invalid role");
} */

// 4.Check if number is divisible by 3 or 5 or Both. Print "Fizz" for multiple of 3,"Buzz" for multiple of 5, "FizzBuzz" for both.
/*let num = Number(prompt("Enter the number"));
if(num % 3 === 0 && num % 5 === 0 ) {
  console.log("FizzBuzz");
  
} else if(num % 5 === 0) {
  console.log("Buzz");
} else if (num % 3 === 0) {
  console.log("Fizz");
} else {
  console.log("Invalid number");
} */

// 5.Create a simple calculator.Take two numbers and operator(+,-,*,/) and calculate the result.
/*let num1 = Number(prompt("Enter first number"));
let num2 = Number(prompt("Enter second number"));
let operator = prompt("Enter operator");

switch(operator) {
  case "+" :
    console.log(`${num1} ${operator} ${num2} = ${num1 + num2}`);
    break;
  case "-" :
    console.log(`${num1} ${operator} ${num2} = ${num1 - num2}`);
    break;  
  case "*" :
    console.log(`${num1} ${operator} ${num2} = ${num1 * num2}`);
    break;
  case "/" :
    console.log(`${num1} ${operator} ${num2} = ${num1 / num2}`);
    break;  
  default :
    console.log("Invalid operator");
} */

// 6. Create a simple ATM program

let totalBalance = 100000;
let userChoice = Number(prompt("Enter your choice [1. Check Balance 2. Deposit 3. Withdraw 4. Exit]: "));

if(userChoice === 1) {
  console.log("Your current balance is : " , totalBalance);
} else if (userChoice === 2) {
  let depositAmount = Number(prompt("Enter Amount to deposit :"));
  if(depositAmount > 0) {
    totalBalance += depositAmount;
    console.log("Deposit successfull!")
    console.log("Your current balance is : " + totalBalance);
  } else {
    console.log("Please enter a valid deposit amount");
  }
} else if(userChoice === 3) {
  let withdrawAmount = Number(prompt("Enter the amount to be withdraw"));
  if(withdrawAmount > 0 && withdrawAmount <= totalBalance) {
    totalBalance -= withdrawAmount;
    console.log("Withdraw successfull!")
    console.log("Your current balance is : " + totalBalance);
  } else {
    console.log("Please enter a valid withdraw amount.")
  }
} else {
  console.log("Thanks for comming!!!");
}

