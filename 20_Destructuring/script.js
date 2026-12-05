/*let person = {
  name : 'Haider Ali',
  age : 20,
  city : 'DG Khan',
  address : {
    streetNo : 'IJ5',
    pincode : 2839939,
    near : 'police station',
    direction : 'right side of railway station',
  },
  isMarried : false,
  country : 'Pakistan',
}

/*let name = person.name;
let address = person['city'];
let code = person.address.pincode;
let isMarried = person.isMarried; */

// destructuring 
/*let {name, city, isMarried,address : {pincode,streetNo}} = person;

console.log(name);
console.log(city);
console.log(isMarried);
console.log(pincode);
console.log(streetNo); */

/*let arr = [1,2,3,4,5];
let [a,b,c,d,e] = arr;
console.log(a);
console.log(b);
console.log(c);
console.log(d);
console.log(e); */


// ***************** Destructuring  arrays
// Basic destructuring
/*let arr = [1,2,3,4,'Haider',false];
let [a,b,c] = arr;
console.log(a);
console.log(b);
console.log(c); */

// Destructuring with Rest Operator
/*let arr = [1,2,3,4,'Haider',false];
let [a,b,c,...d] = arr;
console.log(a);
console.log(b);
console.log(c);
console.log(d); */

// Default values 
/*const [a,b,c,d = 0,e = 0] = [1,2,3,4];
console.log(a);
console.log(b);
console.log(c);
console.log(d);
console.log(e); */

// Skip Array Items
/*// let [first,,,second,,third] = [10,20,30,40,50,60];
let [,,,second] = [10,20,30,40,50,60];
// console.log(first);
console.log(second);
// console.log(third); */


// Swap value 
/*let a = 5; b = 10;
console.log("Value of a before swap " , a);
console.log("Value of b before swap " , b);
let temp = a;
a = b;
b = temp;
console.log("Value of a after swap " , a);
console.log("Value of b after swap " , b);


// swap using destructure method
let a = 5; b = 20;
console.log("Value of a before swap " , a);
console.log("Value of b before swap " , b);
[a,b] = [b,a];
console.log("Value of a after swap " , a);
console.log("Value of b after swap " , b); */


// Nested Array Destructuring
/*let [a,,,[x,y]] = [1,2,3,[5,6]];
console.log(a);
console.log(x);
console.log(y); 

const numbers = ['Haider',['Ali','Muhammad']];
const [user1,[user2,user3]] = numbers;
console.log(user1);
console.log(user3); */

// **************** Destructuring Objects ***************
// Basic destructuring
/*let obj = {
  name : 'Haider Ali',
  age : 20,
}

let {name,age} = obj;
console.log(name);
console.log(age); */

// Destructuring with rest operator
/*let obj = {
  name : 'Haider',
  age : 23,
  city : 'DG khan',
  gender : 'male',
}

let {name, ...other} = obj;
console.log(name);
console.log(other); */

// Default values
/*let obj = {
  name : 'Haider Ali',
  age : 20,
}

let {name,city = "Unknown",age} = obj;
console.log(name);
console.log(city);
console.log(age); */

// Renaming Variables
/*const obj = {
  name : 'Haider Ali',
  age : 23,
};
const {name : fullName, age : year} = obj;
console.log(fullName);
console.log(year); */

// Nested object destructuring
/*const user = {
  id : 1,
  profile : {
    userName : 'Haider Ali',
    country : 'Pakistan',
  }
};

const {
  id,
  profile : {userName,country},
} = user;

console.log(id);
console.log(userName);
console.log(country); */

/*let obj = {
  name : "Haider Ali",
  age : 20,
  address : {
    city : 'DG Khan',
    pincode : 284202,
    arr : [1,2,3,4,5],
  }
}

let {
  name : fullName,
  age,
  address : {pincode : code,city,arr:[a,b,...c]},
} = obj;

console.log(fullName);
console.log(age);
console.log(code);
console.log(city);
// console.log(arr);
console.log(a);
console.log(b);
console.log(c); */


// ************** Destructuring in Function Parameters ***************
/*function sum(a,b) {
  console.log(a + b);
};

// let a = 10; b = 3;
// sum(a,b);
let arr = [10,2];
sum(arr[0],arr[1]); */

// Arrays in Parameter
/*function sum([a,b]) {
  console.log(a + b);
}

let arr = [10,2];
sum(arr); */

// Object destructuring function in Parameters
function greet({name,age}) {
  console.log(`Hello ${name}, Your age is ${age} years`);
};

let obj = {
  name : 'Haider Ali',
  age : 23,
}

greet(obj);


