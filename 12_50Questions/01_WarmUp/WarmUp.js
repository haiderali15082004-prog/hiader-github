// ************ Q1. Create a function that returns the last element of array
/*function getLastElement(localArr) {
  return localArr[localArr.length - 1];
}
let arr = [1,2,3,9,5,7,0];
let lastElement = getLastElement(arr);
console.log(lastElement) */

// ************** Q2. Find the combination of two array.
/*let arr1 = [1,2,3];
let arr2 = [4,5,6];
let arr3 = ['a','b'];
// let combinationOfTwoArray = arr1.concat(arr2,arr3);
let combinationOfTwoArray = [...arr1, ...arr2, ...arr3]
console.log(combinationOfTwoArray); */

// ************* Q3. Generate a random integer between 0 to 18
/*let generateRandom = Math.random() * 18 + 1;
console.log(Math.floor(Math.random() * 18 + 1));
console.log(Math.floor(Math.random() * 18 + 1));
console.log(Math.floor(Math.random() * 18 + 1));
console.log(Math.floor(Math.random() * 18 + 1));
console.log(Math.floor(Math.random() * 18 + 1));
console.log(Math.floor(Math.random() * 18 + 1));
console.log(Math.floor(Math.random() * 18 + 1));
console.log(Math.floor(Math.random() * 18 + 1));
console.log(Math.floor(Math.random() * 18 + 1));
console.log(Math.floor(Math.random() * 18 + 1));
console.log(Math.floor(Math.random() * 18 + 1));
console.log(Math.floor(Math.random() * 18 + 1));
console.log(Math.floor(Math.random() * 18 + 1));
console.log(Math.floor(Math.random() * 18 + 1));
console.log(Math.floor(Math.random() * 18 + 1));
console.log(Math.floor(Math.random() * 18 + 1));
console.log(Math.floor(Math.random() * 18 + 1));
console.log(Math.floor(Math.random() * 18 + 1));
console.log(Math.floor(Math.random() * 18 + 1));
console.log(Math.floor(Math.random() * 18 + 1));
console.log(Math.floor(Math.random() * 18 + 1));
console.log(Math.floor(Math.random() * 18 + 1));
console.log(Math.floor(Math.random() * 18 + 1));
console.log(Math.floor(Math.random() * 18 + 1)); */

// *********** Q4. Create a function that takes an array containing both numbers and string, and return a new array containing only the new array.
/*let arr = [1,2,3,'h','a','i','d','e','r',9,6,5];
let resultArr = arr.filter(elem => {
    // if(typeof elem === 'string') {
    //   return true;
    // } else {
    //   return false;
    // }
    return typeof elem === 'string';
});
console.log(resultArr) */


// *********** */ Q5. Find the maximum number in array
/*let arr = [2,45,3,9,19];
console.log(Math.max(...arr)); */

// *********** Q6. Write a function the return the length of given object(number of keys).
/*let obj = {
  name : "Haider",
  age : 20,
  city : "DG Khan",
}
let getObjectLength = (object) => {
  return `The length of given obje = ${Object.keys(object).length}`;
}
let length = getObjectLength(obj);
console.log(length); */

// **********  Q7. In an array of objects filter out those objects which have gender's value male
/*let arr = [
  {
    name : 'Haider',
    gender : 'male',
  },
  {
    name : 'Muskan',
    gender : 'female',
  },
  {
    name : 'ali',
    gender : 'male',
  }
]
let resultArr = arr.filter(obj => {
  return obj.gender === 'male';
})
console.log(resultArr); */

// *********** Q8. Given an array of strings, return a new array where all strings are in uppercase
/*let arr = ['h','a','i','d','e','r'];
let arrayOfUppercase = arr.map(elem => {
  return elem.toUpperCase();
})
console.log(arrayOfUppercase); */

// ********** Q9. Check if an object is empty(has no keys).
/*let obj = {}
let isEmptyObject = Object.keys(obj).length < 1;
if(isEmptyObject) {
  console.log("Object is empty!!!");
} else {
  console.log("Object is not empty!!!");
} */

// ********** Q10. Create an array of numbers and double each value using map().
/*let arr = [1,2,3,4,5];
let doubleValue = arr.map(elem => {
  return elem * 2;
})
console.log(doubleValue); */

// ********** Q11. Convert an array of strings into a single comma-separated string
/*let arr = [1,'h',5,'a',10,'i'];
let string = arr.join();
console.log(string); */

// ********** Q12. Write a function to flatten a nested array
/*let arr = [1,2,3,4,['a','b','c'],5,6];
console.log(arr.flat(1)); */

// ********** Q13. Write a function that checks if all elements in array are numbers.
/*let arr = [1,2,3,4,'a','b','c',5,6,7];
function checkNumberArray(localArr) {
  /*let isNumbers = true;
  localArr.forEach(element => {
    if(typeof element !== 'number') {
      isNumbers = false;
    }
  });
  return isNumbers; */

/*  let isNumbers = localArr.every(elem => typeof elem === 'number');
  return isNumbers;
}
let isAllNumbers = checkNumberArray(arr);
console.log(isAllNumbers); */

// ********** Q14. Build a simple isPrime() function to check if a number is prime.
/*function isPrime(num) {
  if(num === 0 || num === 1) {
    return false;
  }
  for(let i = 2; i <= Math.sqrt(num); i++) {
    if(num % i === 0)
      return false;
  }
  return true;
}
console.log(isPrime(1)); */

// *********** Q15. Create a function that removes duplicate values from an array
function removeDuplicate(arr) {
  // let set = new Set(arr);
  // return [...set];

  let resultantArr =  arr.filter((element,index) => {
    return arr.indexOf(element) === index;
  })
  return resultantArr;
}

let resultArr = removeDuplicate([1,2,2,3,4,5,1,3]);
console.log(resultArr); 