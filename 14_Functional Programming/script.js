/*

Imperative foreach v/s Declarative foreach
Imperative map v/s Declarative map
Imperative filter v/s Declarative filter
Imperative reduce v/s Declarative reduce
Imperative every v/s Declarative every
Imperative find v/s Declarative find
Sort

*/

// imperative programming
/*let arr = [1,2,3,4,5];
let double = [];
for(let i = 0; i<arr.length; i++) {
  double.push(arr[i] * 2);
}
console.log(double); */


// Declarative Programming
/*let arr = [1,2,3,4,5];
let double = arr.map(function (elem) {
  return (elem * 2);
});
// let double = arr.map(elem => elem * 2);
console.log(double); */

// ********* 1. Pure Functions
/*function sum(a,b) {
  return a + b;
}
let result = sum(2,6);
console.log(result); */
// Impure function
/*function sum(a,b) {
  let sum = a + b;
  console.log(sum);
}
sum(4,1);

let count = 0;
function increment() {
  count++; // shared state
}
increment(); */

// *********** 2. Immutability
/*let str = 'haider';
str[0] = 'A';
let zeroInd = str[0];
console.log(zeroInd);
console.log(str); */

/*let arr = [1,2,4,5,6];
arr[0] = 1000;
console.log(arr); */

/*let obj = {
  name : 'Haider',
  age : 20
}

function replaceName(name) {
  let newObj = {...obj, name}
  return newObj;
}

console.log(obj);
let replacedObj = replaceName("Ali");
console.log(replacedObj);
console.log(obj); */

/*const list = ["One","Two","Three","Foure"];
function addItem(item) {
  const newList = [...list, item];
  return newList;
}
console.log(list);
let newList = addItem('Five');
console.log(newList);
console.log(list); */

/*let arr = ['one','two','three'];
function removeLastItem(arr) {
  // let newArr = arr.slice(0, arr.length-1);
  let newArr = arr.slice(0,-1);
  return newArr;
}
let newArr = removeLastItem(arr);
console.log(newArr);
console.log(arr); */

// *********** 3. Declarative Code
/*let arr = [1,3,4,5];
let double = [];
for(let i = 0; i < arr.length; i++) {
  double.push(arr[i] * 2);
}
console.log(double); 

const arr = [1,2,3,4];
let double = arr.map(elem => elem * 2);
console.log(double); */

// *********** 4. Avoid Shared State
/*let total = 0;
function addAmount(amount) {
  total += amount;
}
console.log(total);
addAmount(100);
console.log(total);

function add(a,b) {
  return a + b;
}
let result = add(2,5);
console.log(result); */

// ********** 5. Avoid Side Effect
// Side Effect
/*function logMessage(msg) {
  console.log(msg); // side effect : interacts with console
}
logMessage("Hello How are you");

// No Side Effect
function getGreeting(name) {
  return `Hello ${name}`;
}
let result = getGreeting('Haider');
consolex.log(result); 

function capitalizeFirstLetter(str) {
  let newStr = str.charAt(0).toUpperCase() + str.slice(1);
  return newStr;
}
let newStr = capitalizeFirstLetter('hello');
console.log(newStr); */

// ********* 6. Reuse Or Compose Logic
/*let str = "Haider Ali Khan";
const toLower = str => str.toLowerCase();
const removeSpaces = str => str.replaceAll(' ', '');
const atTheRate = str => '@' + str;

let result = atTheRate(removeSpaces(toLower(str)));
console.log(result); */

// *********** 7. Do not iterate(Imperatively)
// Imperative Style
/*let arr = [1,2,3,4,5,6,7,8,9];
let odd = [];
for(let n of arr) {
  if(n % 2 === 0) {
    odd.push(n);
  }
}
console.log(odd);
// Declarative Style
const oddNum = arr.filter(n => n % 2 === 0);
console.log(oddNum); */

// ********** 8. Loose Coupling
/*let endPoint = "https://www.example.com";

function fetchDate(endPoint, route) {
  fetch(`${endPoint}/${route}`);
}

fetchDate(endPoint, user);
fetchDate(endPoint, product);
fetchDate(endPoint, reviews); */

/*function fetchDate(fn) {
  let endPoint = "https://www.example.com";
  fn(endPoint);
}
function getUser(endPoint) {
  fetch(`${endPoint}/user`);
}
function getProduct(endPoint) {
  fetch(`${endPoint}/product`);
}
fetchDate(getUser);
fetchDate(getProduct); */

// Notification System
/*function sendEmail(user) {
  console.log("Email send to : ", user.email);
}

function sendSms(user) {
  console.log("Sms send to : ", user.phone);
}

function sendSmsWhatsApp(user) {
  console.log("WhatsApp SMS send to : ", user.phone);
}

let user = {
  name : 'Haider',
  email : 'haider1234@gmail.com',
  phone : 12345678
}
sendEmail(user);
sendSms(user);
sendSmsWhatsApp(user); */

/*let user = {
  name : 'Haider',
  email : 'haider1234@gmail.com',
  phone : 12345678
} */

/*function sendMessage(msg, sendTo) {
  console.log(`${msg}  ${sendTo}`)
}
sendMessage("Email send to : ", user.email);
sendMessage("SMS send to : ", user.phone);
sendMessage("WHATSAp send to : ", user.phone); */

/*function sendEmail(user) {
  console.log("Email send to : ", user.email);
}

function sendSms(user) {
  console.log("Sms send to : ", user.phone);
}

function sendSmsWhatsApp(user) {
  console.log("WhatsApp SMS send to : ", user.phone);
}

function sendMessage(user,notifyFu) {
  console.log("Since you are authorized");
  notifyFu(user);
}

let user1 = {
  name : 'Ali',
  email : 'ali@gmail.com',
  phone : 1888888888888
}

let user2 = {
  name : 'Abbas',
  email : 'Abbas@gmail.com',
  phone : 1239988738
}

sendMessage(user,sendEmail);
sendMessage(user1,sendSms);
sendMessage(user2,sendSmsWhatsApp); */

// *********** 9. First class functions, callback functions ,higher order functions
/*function greetHello() {
  return "Hello";
}

function greetBye() {
  return "Bye";
}

function greetWithName(fn,name) {
  return fn() + " " + name;
}

let result = greetWithName(greetBye,"Haider Ali Khan");
console.log(result); */

/*function func() {
  console.log("func1");
}
function HOD(cf) {
  return cf;
}
let result = HOD(func);
// console.log(result);
result(); */

/*const greet = () => "Hello!!!";
const callWithName = fu => name => `${fu()} ${name}`;
const greetUser = callWithName(greet);
console.log(greetUser("School4U")); */


// *************** Imperative every v/s Declarative every

// Imperative every() method
// let arr = [1,2,3,5,34,30];
let arr = [2,4,6,34,30];
let evenLogic = num => num % 2 === 0;

function myEvery(callback) {
  for(let i = 0; i < arr.length; i++) {
    if(!callback(arr[i])) {
      return false;
    }
  }
  return true;
}

Array.prototype.ownEvery = myEvery;

let result = arr.ownEvery(evenLogic)
console.log(result);

// Declarative every() method
/*let result1 = arr.every((elem) => {
  return typeof elem === 'number';
})
console.log(result1); */

// *************** Imperative find v/s Declarative find
/*let result2 = arr.find(elem => elem === 5);
let result3 = arr.find(elem => elem === 10);
console.log(result2);
console.log(result3);

// Imperative filter v/s Declarative filter

let logicFn = elem => elem % 2 === 0;

function MyForEach(logic) {
  let outputArr = [];
  for(let i = 0; i < arr.length; i++) {
    if(logic(arr[i])) {
      outputArr.push(arr[i]);
    }
  }
  return outputArr;
}

Array.prototype.OwnForEach = MyForEach;

// let resultArr = arr.OwnForEach(logicFn);
let resultArr = arr.OwnForEach(elem => elem % 2 !== 0);
console.log(resultArr); */