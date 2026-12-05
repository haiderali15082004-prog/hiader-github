// 1.For an array with marks of students find the average marks of the entire class.
/*let marks = [50,70,79,80,85,90,65,78];
let sum = marks.reduce((acc,curr) => {
  return acc + curr;
})
let average = sum/marks.length;
console.log(`sum = ${sum}`);
console.log(`average = ${average}`); */

// 2.Create an array with the given lenght(n) and fill with 0.
/*let arr = new Array(20).fill(0);
console.log(arr); */

// 3.Create an array with the given length(n) and store natural numbers from 1 to n.
/*let n = 20;
let arr = new Array(n).fill(0);
arr.forEach((item, index) => {
  arr[index] = index + 1;
})
console.log(arr); */

// 4 Consider an array of mcu heroes
/*let heroes = ["ironman","captain","black widow","wanda","hulk","black panther"];
// a. Add spiderman at the end and thra at the start
let newHeroes1 = heroes.push("spiderman");
console.log(newHerores1);
let newHeroes2 = heroes.unshift("thra");
console.log(newHeroes2);
console.log(heroes);
// b. remove black widow and add hawkeye in its place.
heroes.splice(3,1,"hawkeye");
console.log(heroes);
// c. Check wether captain is present in the array
console.log(heroes.includes("captain")); */

// 5.How to check if given thing is array or not? How to convert other datatypes to array? What if we try to convert an object into an array?
// let test = "haider";
// let test = {
//   name : "Haider"
// };
// let test = 5;
// console.log(Array.isArray(test));
// console.log(Array.from(test));

// 6.We have three variables a,b,c,d contains any number, b contains any string, c contain any object, and d contains any array. Can we create any array from all these four variables? If yes, How?
/*let a = 1;
let b = "haider";
let c = {
  name : "Ali"
}
let d = [1,3,4];
console.log(Array.of(a,b,c,d));*/

// 7.Check whether given string is palindrome or not.
// let str = "hello";
/*let str = "ollo";
let revStr = str.split("").reverse().join("");
if(str === revStr) {
  console.log("Palindrome string");
} else {
  console.log("Not a palindrome string");
} */

// 8.Capitalize the first letter of every word in a sentence.
let sentence = "Lorem ipsum, dolor sit amet consectetur adipisicing elit.";
let newArr = sentence.split(" ").map((elem) => {
  return elem.charAt(0).toUpperCase() + elem.slice(1);
});
let finalString = newArr.join(" ");
console.log(finalString);
