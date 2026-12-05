// ********* Q16. What's the difference between parseInt and number()?
/*console.log(parseInt("123.3453"));
console.log(Number("123.3453"));

console.log(typeof parseInt("123.3453"));
console.log(typeof Number("123.3453"));

console.log(parseInt("123.3453px"));
console.log(parseFloat("123.3453px"));
console.log(Number("123.3453px"));

// convert the decimal number into binary number
console.log(parseInt("10",2));
console.log(Number("10"));
// convert the decimal number into binary number
console.log(parseInt("110",2));
console.log(Number("110"));

// convert the decimal number into hexadecimal number
console.log(parseInt("110",16));
console.log(Number("110"));  */

// ******** Q17. Why does 0.1 + 0.2 !== 0.3 in JavaScript?
// ******** Q18. Explain floating-point precision issues in JavaScript.
// Where is floating-point precision issues. Does not happent proper conversion in binary form
/*console.log(0.1 + 0.2 !== 0.3);
console.log(0.1 + 0.2 === 0.3);
console.log(0.1 + 0.2); */

// ******** Q19. How would you handle high-precision decimal math in JavaScript?
/*let sum1 = (0.1 + 0.2).toFixed(4);
console.log(sum1)
console.log(typeof sum1);
let sum2 = Number((0.1 + 0.2).toFixed(4));
console.log(sum2)
console.log(typeof sum2);
console.log(sum2 !== 0.3); */
        // *********** alternative method **************
/*let Decimal = require('decimal.js');
let num1 = Decimal(0.1);
let num2 = Decimal(0.2);
let sum = num1.plus(num2);
console.log(typeof sum);
console.log(Number(sum)); */

// *********** Q20. What is difference between slice and splice?
// slice() only cut the elements of string or array.It cannot change the original string or array. It return result only which is created using slice().It can take both positive and negative index.
/*let string = "Haider";
console.log(string.slice(1));
console.log(string.slice(-5));
console.log(string.slice(1,4));
console.log(string.slice(1,4+1));

let arr = ['h','a','i','d','e','r'];
console.log(arr.slice(1));
console.log(arr.slice(-5));
console.log(arr.slice(-5,-2));
console.log(arr.slice(1,4));
console.log(arr.slice(1,4+1));

// splice() can cut, update and delete the element of array.It can change the original array.It return the result and elements which are cut, update or deleted.It take only both positive and negative index.
let test = arr.splice(1,2,'y');
console.log(test);
console.log(arr); */

// ******** Q21. Create a function that reverse each world of a given sentence.
/*let sentence = "I am Haider Ali Buzdar";
let finalResult = sentence.split(' ').map(word => {
        let reverseWord = word.split('').reverse().join('');
        return reverseWord; 
}).join(' ');

console.log(finalResult); */

// ******** Q22. In an array of numbers and strings, only add those numbers which are not strings.
/*let arr = [1,2,'22',3,'haider',4,5];
let sum = 0;
arr.forEach(item => {
        if(typeof item === 'number') {
                sum += item;
        }
});
console.log(sum); */

// ********* Q23. How would you check if a number is an integer?
/*  // let num = 123.2345;
let num = 123;
console.log(`Number is integer = ${Number.isInteger(num)}`);
console.log(`Number is integer = ${num % 1 === 0}`); */

// ******** Q24. Write a JavaScript function that reverse a number
/*function reverseNumber(num) {
        return Number(num.toString().split('').reverse().join(''));
}
let result = reverseNumber(12345);
console.log(result); */

// ******** Q25. Write a javascript function that returns a passed string with letters in alphabetical order.
/*let string = "Haider Ali Khan";
function sortInAlphabeticalOrder(string) {
        // return string.split('').sort().join('').trim();
        return string.split(' ').sort().join(' ');
}
let result = sortInAlphabeticalOrder(string);
console.log(result); */

// ******** Q26. Write a Javascript function that accepts a string as a parameter and converts the first letter of each word of the string in upper case.
/*let sentence = "hey i am haider ali khan buzdar. now i am student in gomal university";
const capitalizeFirstLetter = (string) => {
     let resultArr = string.split(' ').map(word => {
        return word.charAt(0).toUpperCase() + word.slice(1);
     })   
     return resultArr.join(' ');
}
let result = capitalizeFirstLetter(sentence);
console.log(result); */

// ********* Q27. Write a JavaScript function to get the first element of an array.Passing a paramerters 'n' will return the first 'n' elements of the array.
/*function getArrayElement(arr, n) {
        if(!n) {
                return arr[0];
        }else if(n > arr.length) {
                console.log("Elements are less than n !!!");
        } else {
                return (arr.slice(0,n));
        }
        
}
let result = getArrayElement([1,2,3,4],3);
console.log(result); */

// ******** Q28. Write a javascript function to get the number of occurences of each letter in specified string.
/*let str = "haiderali";
let obj = {};
function getOccurence(string) {
      string.split('').forEach(letter => {
        if(obj.hasOwnProperty(letter)) {
                obj[letter] ++;
        } else {
                obj[letter] = 1;
        }
      });  
//       for(let key in obj){
//                 console.log(`${key} = ${obj[key]}`);
//         }
let arr = Object.entries(obj);
arr.forEach(entryArr => {
        console.log(`${entryArr[0]} ${entryArr[1]}`);
});
}
getOccurence(str); */

// ********* Q29. Write a javascript program to find the most frequent item of an array.
/*let arr = [1,5,3,4,2,3,5,2,3,2];
function mostFrequentItem(arr) {
        let freqObj = {};
        arr.forEach(letter => {
                if(freqObj.hasOwnProperty(letter)) {
                        freqObj[letter] ++;
                } else {
                        freqObj[letter] = 1;
                }
        });
        let maxFreq = Math.max(...Object.values(freqObj));

        let keyValueArr = Object.entries(freqObj);
        let filteredArray = keyValueArr.filter(entryArr => {
               return entryArr[1] === maxFreq;
        })
        console.log(filteredArray);
}
mostFrequentItem(arr); */

// ********* Q30. Write a javascript program to shuffle an array.
let arr = [1,2,3,4,5];
for(let index in arr) {
        let randomIndex = Math.floor(Math.random() * arr.length);
        // let temp = arr[index];
        // arr[index] = arr[randomIndex];
        // arr[randomIndex] = temp;

        [arr[randomIndex], arr[index]] = [arr[index], arr[randomIndex]];
}
console.log(arr);