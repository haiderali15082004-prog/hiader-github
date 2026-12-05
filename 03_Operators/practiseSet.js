// 1. Get user to input two number using prompt and print their possible arithmetic result.
/*let num1 = Number(prompt("Enter first number : "));
let num2 = Number(prompt("Enter Second number : "));
console.log(num1);
console.log(num2);

console.log("Sum of num1 and num2 = " , num1 + num2);
console.log("Substraction num1 and num2 = " , num1 - num2);
console.log("Multiplication of num1 and num2 = " , num1 * num2);
console.log("Division of num1 and num2 = " , num1 / num2);
console.log("Modulus of num1 and num2 = " , num1 % num2);
console.log("Exponent of num1 and num2 = " , num1 ** num2);
*/
// 2. Can we chain assignment operators ?
/*let a = b = c = 15;
console.log(a);
console.log(b);
console.log(c); */

// 3. Get user input a number using prompt and check whether even or odd using ternary operator
/*let num = Number(prompt("Enter the number = "));
console.log("Given number is = ",num);
let checkedNumber = (num % 2 === 0) ? "even number" : "odd number";
console.log(checkedNumber); */

// 4. What is the final value of x?
/*let x = 5;
x += 3;
x -= 2;
x *= 4;
x /= 6;
x %= 3;
console.log(x); */


// 5. Check if a number is within a range between 10 and 20
/*let num = 5;
console.log(num >= 10 && num <= 20);

let a = 25;
let result =(a >= 10 && a <= 20) ? "In range" : "Not in range";
console.log(result); */

// 6. Write a program to find the largest number between 3 numbers using ternary operator
/*let a = 15, b = 13, c = 2;
let result = a > b ? (a > c ? a : c) : (b > c ? b : c);
console.log(result); */

// 7.Take an email and password from the user.If the email or password is incorrect or does not match the stored values, display the message "login successfully" and "Invalid userName or password"
/*let userName = "Haider";
let password = "haider12345";
let databaseUser = "Haider";
let databasePassword = "haider12345";
let result = (userName && password && userName === databaseUser && password === databasePassword) ? "login successfully" : "Invalid userName or password";
console.log(result); */

// 8.What will be the output of the following JavaScript code ?
/*let a = 5, b = 13 , c = 23;
let result = a++ + --b * c-- - ++a + b-- / --c;
console.log("a = " , a);
console.log("b = " , b);
console.log("c = " , c);
console.log("Result = " , result); */

// 9.What is the output of console.log(~a) where a = 0;
/*let a = 0;
console.log(~a);

// 10.What will be the output of the following JavaScript code ?
let x = 10;
let y = 5;
let z = "10";

x += y * 2;
let isEqual = x == z;
let isStrickEqual = x === z;
let logicTest = (isEqual || isStrickEqual) && !(y > 10);

let result = logicTest ? ++x : --y;
console.log("x : ", x);
console.log("y : ", y);
console.log("z : ", z);
console.log("isEqual : ", isEqual);
console.log("isStrickEqual : ", isStrickEqual) ;
console.log("logicTest : ", logicTest);

console.log("result : ", result);
console.log("Type of z : " , typeof z); */

// 11.What will be the output of following JavaScript code ?
// console.log(7 >> 1);
let a = 6;
let b = 3;
let c = "6";

a +=b << 1;
let d = a & b;
let e = a | b;
let f = a ^ b;
let g = ~a;

let check = (a == c) && (d < e) || !(f ===e);
let result = check ? typeof g : --b;

console.log("a : " , a);
console.log("b : " , b);
console.log("c : " , c);
console.log("d : " , d);
console.log("e : " , e);
console.log("f : " , f);
console.log("g : " , g);
console.log("check : " , check);
console.log("result : " , result);