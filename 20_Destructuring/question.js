// Q1. What will be the output?
/*let arr = [1,2,3,4];
let obj = {...arr};
console.log(obj); */

// const { useState } = require("react");

// Q2. How does using spread help avoid mutation? Modify the object without affecting the original?
/*let obj = {
  name : 'Haider Ali',
  age : 20,
};

let newObj = {
  ...obj,
  city : 'DG Khan',
  country : 'Pakistan',
};

newObj.gender = 'male',

console.log(newObj);
console.log(obj); */

// Q3. Write a function that take numbers as argument and separates even and odd numbers and return an object with evens and odds and destructure the output while calling function.
/*function separateEvenOdd(...numbers) {
  let even = numbers.filter((elem) => {
    return elem % 2 === 0;
  });
  let odd = numbers.filter((elem) => {
    return elem % 2 !== 0;
  })
  return {
    even,
    odd
  }
}

let {even,odd} = separateEvenOdd(1,2,3,4,5,6,7,8);
console.log(even);
console.log(odd); */

/*Q4. Create a Customer JavaScript function that behaves like React's useState.
      The function should:
        . Store a value (like state).
        . Return two things: the current value and a function to update it.
      User array destructuring to extact both the value and the setter when calling your function.  
*/
// let [value,setValue] = useState(0);
function useState(initialValue) {
  let value = initialValue;

  function setValue(val) {
    value = val;
  }

  function getValue() {
    return value;
  }

  return [getValue, setValue];
}

let [getCount, setCount] = useState(0);
console.log(getCount());
setCount(5);
console.log(getCount());