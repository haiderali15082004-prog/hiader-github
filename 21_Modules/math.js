
// ************* CommonJS Modules(CJS) ***************

// ********* Export single item
/*let name = 'Haider Ali';
module.exports = name; */

/*function greet(name) {
  console.log(`Hello, ${name}`);
}
module.exports = greet; */

// ********** Export multiple items

/*let name = 'Haider Ali';
let age = 21;

module.exports = {
  name,
  age
} */


/*function sum(a,b) {
  return a + b;
}

function subtract(a,b) {
  return a - b;
}

module.exports = {
  sum,
  subtract,
} */



  // **************** ES6 Modules(modern JavaScript) ******************

  // ****** Default Export
  /*export default function add(a,b) {
    console.log(a + b);
  } */

  /*function sum(a,b) {
    return a + b;
  }

  function subtract(a,b) {
    return a - b;
  }

  function multiply(a,b) {
    return a * b;
  }

  function divide(a,b) {
    return a/b;
  }

  function module(a,b) {
    return a % b;
  }

  export default {
    sum,
    subtract,
    multiply,
    divide,
    module,
  } 
  */

  
  // *********** Named Export

  function sum(a,b) {
    return a + b;
  }

  export function subtract(a,b) {
    return a - b;
  }

  export const  multiply = (a,b) => {
    return a * b;
  }

  function division(a,b) {
    return a/b;
  }

  function module(a,b) {
    return a % b;
  }

  export default sum;

  export {division};

  export {
    // division,
    module,
  }
