
// ************** (Spread Operator) *****************

//********* Spread Array 
/*let arr = [1,2,3,4,5];
// console.log(...arr);
let newArr = [...arr,11,12,13,14,'Haider'];
console.log(newArr); */

// ********* Copying Arrays(Shallow Copy)
/*let original = [1,2,3,4,5];
let copyArr = [...original];
copyArr.push(6);
console.log(copyArr);
console.log(original); */

// ********* Merging Arrays
/*let boys = ['Haider','Ali','Muhammad'];
let girls = ['Muskan','Iqra','Amina'];
let mergedArray = [...boys,...girls];
console.log(mergedArray); */

// ********** Spread String 
/*let str = 'Haider Ali';
console.log(...str);
let strArray = [...str];
console.log(strArray); */


// *********** Spread in function calls
/*let users = ['Haider','Ali','Muhammad'];
function consoleUsers (user1,user2,user3) {
  console.log(user1);
  console.log(user2);
  console.log(user3);
}

consoleUsers(users);
consoleUsers(...users); */

// ********** Spread Objects
/*let obj = {
  name : 'Hiader',
  age : 20,
  passion : 'coding',
  city : 'DG Khan',
}

// let copyObj = {...obj};
// console.log(copyObj);
let modifiedObj = {...obj,country : 'pakistan',age : 25, passion : 'teching'};
console.log(modifiedObj);
console.log(obj); */


// ********** Merging Objects
/*let a = {
  x : 1,
}

let b = {
  y : 2,
}

let mergedObjects = {...a, ...b};
console.log(mergedObjects); */


// ******************** (Rest Operator) ********************

// ************ Rest in Function Parameters
/*function sum(...arr) {
  // console.log(arguments);
  console.log(arr);
  let sum = arr.reduce((acc,curr) => {
    return acc + curr;
  })
  return sum;
}

let outPut = sum(1,2,3,4,5);
console.log(outPut); */

/*function printNumbers(...numbers) {
  console.log(numbers);
}
printNumbers(1,2,3,4,5,6,7); */

// *************** Rest with destructing Array
/*let [first, ...rest] = [100,200,300,400];
console.log(first);
console.log(rest); */


// ************** Rest with destructing Object
let person = { name: 'Haider', age : 20, city : 'DG Khan' };
let {name, ...others} = person;
console.log(name);
console.log(others); 
