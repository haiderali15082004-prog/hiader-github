/*let n = 5;

let sum = 0;
for(let i = 0; i <= n; i++) {
  sum += i;
}
console.log("Sum = ", sum); */

/*function sumFunction(n) {
  let sum = 0;
for(let i = 0; i <= n; i++) {
  sum += i;
}
console.log("Sum = ", sum);
}

sumFunction(5);
sumFunction(15); */

// 4 ways to create a functions

 /*
  // 1.without parameter list and without return
  function myFunction() {
    console.log("Hello world!");
  }

  myFunction();

  // 2.without parameter list and with return
  function printFunction() {
    return "Hello world!!!";
  }
  // console.log(printFunction());
  let result = printFunction();
  console.log(result);

  // 3.with parameter list and without return
  function beta(name) {
    console.log("Hello bro welcome : " , name);
  }
  beta();
  beta("Haider");

  // 4.with parameter list and with return
  function greet(name) {
    return "Hello bro : " + name;
  }
  let a = greet("Haider");
  console.log(a);

  function sum(x,y) {
    let s = x + y;
    return s;
  }

  let resultOfSum = sum(2,8);
  console.log("Sum of two numbers : " + resultOfSum);
   */


  // Default Parameters

  /*function greet(name = "Guest") {
    console.log("Hello, " + name + "!");
  }

  greet("Haider");
  greet(); */

  // Types of functions
  // 1. Function declaration(normal function)
  /*function sum(a,b) {
    return a + b;
  }
  // let a = sum();
  let a = sum(2,8);
  console.log(a);

  // 2. Function Expresion
  let sum2 = function(a,b) {
    return a + b;
  }
  // let b = sum2();
  let b = sum2(5,10);
  console.log(b); */ 

  // 3. Arrow function(fat arrow function)
  /*let guest = () => {
    console.log("Hello world!");
  }
  console.log(guest()); */

  // 4. Anonymous function 
  /*setTimeout(function(){
    console.log("Hello world");
  },2000); */

  // 5.IIFE(Immediately Invoked Function Expression)
  console.log("Immediately Invoked Function Expression");
  (function(){
    console.log("Hello World");
  })();