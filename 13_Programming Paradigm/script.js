// Programming Paradigm :- Programming paradigm is a style or way of programming.

/*let arr = [1,5,3,8,6,10,7];
// for(let i = 0; i < arr.length; i++) {
//   console.log(arr[i]);
// }

arr.map((element) => console.log(element)); */

/* ********** Imperative Paradigm ********** */
// Procedural Programming :- is procedure / functions
/*function checkNumber(num) {
  if(num === 0)
    consoleZero();
  else if(num > 0)
    positive();
  else
    negative();
  consoleEnd();
}

function consoleZero() {
  console.log("Number is zero!!!");
}

function positive() {
  console.log("Number is positive");
}

function negative() {
  console.log("Number is negative");
}

function consoleEnd() {
  console.log("Program is end..!!");
}

// checkNumber(5);
// checkNumber(-5);
checkNumber(0); */

// Structured Programming :- sequence(if, else), iterate
/*function checkNumber(num) {
  if(num === 0) {
    console.log("Number is zero");
  } else if(num > 0) {
    console.log("Number is positive");
  } else {
    console.log("Number is negative");
  }
  console.log("Program is end!!!");
}
checkNumber(10); */

/* ********** Declarative Paradigm ***********  */
// Functional Programming :-
/*function sum(a,b) {
  return a+b;
}
let result = sum(1,3);
console.log(result); */

/*let arr = [1,2,3,4,5];
function doubleTheElements(arr) {
  let result = arr.map((elem) => {
    return elem * 2;
  });
  return result;
}
let newArr = doubleTheElements(arr);
console.log(newArr);
console.log(arr); */

/* ********** Object Oriented Programming *********** */
/*class Car {
  age = 3;
  constructor(name) {
    this.name = name;
  }

  start() {
    console.log("Starting the car...");
  }

  stop() {
    console.log("Stopping the car...");
  }
}

let toyyota = new Car('toyyota');
console.log(toyyota);
toyyota.start();
toyyota.stop(); */

/* *********** Event-Driven Programming *********** */
/*function consoleClick() {
  console.log("I clicked!!!");
} */

/* ********** Asynchronous Programming *********** */
setTimeout(() => {
  console.log("Task1");
},5000);

setTimeout(() => {
  console.log("Task2");
},3000);

setTimeout(() => {
  console.log("Task3")
},4000);
