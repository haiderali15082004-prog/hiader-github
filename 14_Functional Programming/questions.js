// Q2.How would you use .map() to transform list of products into list of HTML elements
/*const products = [
  { id: 1, name: "Laptop", price: 800 },
  { id: 2, name: "Mobile", price: 500 },
  { id: 3, name: "Keyboard", price: 50 },
  { id: 4, name: "Mouse", price: 20 }
];

const productHTML = products.map((product) => {
return `
  <div>
    <h2>${product.name}</h2>
    <p>Price: $${product.price}</p>
  </div>
`;
});

document.getElementById("productList").innerHTML = productHTML.join(""); */

// Q3. How do you use .reduce() to calculate the total price in a shopping cart?
/*let arr = [2,3,4,9,2];
let result = arr.reduce((acc, curr) => {
  return acc + curr;
},0);
console.log(result); */

// Q4. Explain immutability and how you would update an object in an array without mutating the original.
/*let user = {
  name : "Haider",
  age : 23,
}

function updateName(user,name) {
  let newObj = {...user, name}
  return newObj;
}

console.log(user);
let updatedObj = updateName(user, 'Ali');
console.log(updatedObj);
console.log(user); */

// Q5. How would you compose multiple functions to transform data step-by-step(e.g., sanitize-> trim -> capitalize)? Scenario: You're preparing user input before storing it.(Expected knowledge: Function composition,chaining,pipe or compose logic.)

/*let str = "Haider";
let reverseString = str.split('').reverse().join('');
console.log(reverseString);

let add2 = num => num + 2;
let multiply5 = num => num * 5;
let subtract10 = num => num - 10;
// let result = subtract10(multiply5(add2(5)));
// console.log(result);

// compose -> right to left
// pipe -> left to right

function compose(...fns) {
  return function(val) {
    return fns.reduceRight((acc,currFn) => {
    return currFn(acc);
  },val)
  }
}

function pipe(...fns) {
  return function(val) {
    return fns.reduce((acc,currFn) => {
    return currFn(acc);
  },val)
  }
}
let result1 = compose(subtract10,multiply5,add2)(6);
let result2 = pipe(subtract10,multiply5,add2)(6);
console.log(result1);
console.log(result2); */

// Step 1: Sanitize input
/*function sanitize(str) {
    return str.replace(/[^a-zA-Z\s]/g, "");
}

// Step 2: Trim extra spaces
function trim(str) {
    return str.trim();
}

// Step 3: Capitalize first letter
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

let userName = "  haider123  ";

let result = capitalize(trim(sanitize(userName)));

console.log(result);



const compose = (...functions) => {
    return (value) => {
        return functions.reduceRight(
            (result, fn) => fn(result),
            value
        );
    };
};

const prepareUserInputValue = compose(
    capitalize,
    trim,
    sanitize
);

console.log(prepareUserInputValue("  haider123  "));  



const pipe = (...functions) => {
    return (value) => {
        return functions.reduce(
            (result, fn) => fn(result),
            value
        );
    };
};

const prepareUserInput = pipe(
    sanitize,
    trim,
    capitalize
);

console.log(prepareUserInput("  haider123  ")); */

// Q6. What is difference between forEach and map, and when is it wrong to use map?
/* 

The most important difference is:
- map(): Transforms array elements and returns a new array.
- forEach(): Executes an operation for each element but does not return a new array.

const products = [
    { name: "Laptop", price: 1000 },
    { name: "Mobile", price: 500 },
    { name: "Keyboard", price: 100 }
];

const discountedProducts = products.map((product) => {
    return {
        ...product,
        price: product.price * 0.9
    };
});

console.log(discountedProducts);

Remember this simple rule:
- If you want to transform data, use map().
- If you want to perform an action, use forEach().

const nums = [1, 2, 3];
const squares = nums.map(n => n * n);
// [1, 4, 9]

const nums = [1, 2, 3];
nums.forEach(n => {
    console.log(n);
});

*/

// Q7. How do you implement your own version of .map() function on arrays?
let arr = [1,2,3,4,5,6];

let squareLogic = (r) => {
  return r*r;
}

let cubeLogic = (r) => {
  return r*r*r;
}

let diameterLogic = (r) => {
  return r*2;
}

let Calculate = function(logicFu) {
  let outputArr = [];
  for(let i = 0; i<arr.length; i++) {
    outputArr.push(logicFu(arr[i]));
  }
  return outputArr;
}

Array.prototype.ownMap = Calculate;
let result = arr.ownMap(diameterLogic);
console.log(result);

// let squareArr = Calculate(arr, squareLogic);
// console.log(squareArr);
// let cubeArr = Calculate(arr,cubeLogic);
// console.log(cubeArr);
// let diameterArr = Calculate(arr,diameterLogic);
// console.log(diameterArr);

// let diameter = arr.map(diameterLogic)
// console.log(diameter);

// function cube(arr) {
//   let outputArr = [];
//   for(let i = 0; i<arr.length; i++) {
//     outputArr.push(arr[i] * arr[i] * arr[i]);
//   }
//   return outputArr;
// }

// function diameter(arr) {
//   let outputArr = [];
//   for(let i = 0; i<arr.length; i++) {
//     outputArr.push(2 * arr[i] );
//   }
//   return outputArr;
// }

// let squareArr = square(arr);
// let cubeArr = cube(arr);
// let diameterArr = diameter(arr);
// console.log(squareArr);
// console.log(cubeArr);
// console.log(diameterArr);