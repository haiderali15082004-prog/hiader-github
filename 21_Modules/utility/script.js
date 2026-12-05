
// ************* CommonJS Modules(CJS) ***************

// ********* Import single item
/* const name = require('../math.js');
console.log(name); */

/*const greetFunc = require('../math.js');
greetFunc('Haider Ali'); */


// ********** Import multiple items
/*const obj = require('../math.js');

console.log(obj);
console.log(obj.name);
console.log(obj.age); */

/*const {name, age} = require('./math.js');
console.log(name);
console.log(age); */

/*const {sum, subtract} = require('../math.js');

let result1 = sum(2,3);
console.log(result1);

let result2 = subtract(5,2);
console.log(result2); */




// **************** ES6 Modules(modern JavaScript) ******************
// ******* Default Import
/*import defaultFunc from '../math.js';
defaultFunc(5,2); */

/*import obj from '../math.js';
let {sum,subtract,multiply,divide,module} = obj;

console.log(sum(3,2));
console.log(subtract(3,2));
console.log(multiply(3,2));
console.log(divide(3,2));
console.log(module(3,2)); 
*/

// default Import
import sumFunc, {subtract as subFunction,multiply,division,module,} from '../math.js';
console.log(sumFunc(2,4));

// Named Import
import {
  subtract as subFunction,
  multiply,
  division,
  module,
} from '../math.js';

// console.log(subtract(5,3));
console.log(multiply(5,3));
console.log(division(5,3));
console.log(module(5,3));
console.log(subFunction(50,1));

