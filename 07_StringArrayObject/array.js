/*let marks = [20,49,80,87,76,90,100];
console.log(marks);

let color = ["green","red","blue"];
console.log(color);

let personalInfo = ["Haider", 15, "Gomal"];
console.log(personalInfo);

let number = [20];
console.log(20);

// Array using array constructor
let arr = new Array(20).fill(0);
console.log(arr);

let arr1 = Array(10);
console.log(arr1);

console.log(number.length);
console.log(arr1.length); */

// Arrays are mutable
    //  let arr = [1,20,80,38,70,27,50];
/*console.log(arr[2]);
console.log(arr[6]);
arr[4] = 100;
console.log(arr[4]);
console.log(arr); */

/*for(let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
}
for(let i of arr) {
  console.log(i);
}
for(let i in arr) {
  console.log(i);
} */

//         ********* Array Methods **********
// push()
// let arr = [20,50,30,"Haider",80,90,60];
/*console.log(arr.length);
let a = arr.push(1000);
console.log(a);
console.log(arr, arr.length);

// pop()
let b = arr.pop();
console.log(b);
console.log(arr);
console.log(arr.length); */

// unshift()
/*let c = arr.unshift(999);
console.log(c);
console.log(arr);

// shift()
let d = arr.shift();
console.log(d);
console.log(arr); */

// splice()
/*let e = arr.splice(2,3);
console.log(e);
console.log(arr);
let f = arr.splice(2,0,100,200,300);
console.log(f);
console.log(arr); */

// let arr = [10,20,30,40,50,60,70,80,90];
// sclice()
/*let a = arr.slice(2,5);
console.log(a);
console.log(arr);
let b = arr.slice(2,-3);
console.log(b);
console.log(arr);
let c = arr.slice(4,-1);
console.log(c); */

// concat()
/*let arr1 = [1,2,3];
let arr2 = ["haider","ali","abbas"];
/*let newArray = arr.concat(arr1,arr2);
console.log(newArray); */

// spread operator
/*let newArr = [...arr,...arr1,...arr2];
console.log(newArr); */

// join()
/*let fruits = ["manago","apple","banana","cherry","manago","cherry"];
console.log(fruits); */
// let newArray = fruits.join();
// let newArray = fruits.join("&");
/*let newArray = fruits.join(" ");
console.log(newArray);

// toString()
let toStringArray = fruits.toString();
console.log(toStringArray);

// includes()
let result1 = fruits.includes("apple");
console.log(result1);
let result2 = fruits.includes("orange");
console.log(result2);

// indexOf()
let result3 = fruits.indexOf("cherry");
console.log(result3);
let result4 = fruits.indexOf("orange");
console.log(result4); */

// reverse()
/*let test = fruits.reverse();
console.log(test);*/

// find()
/*let result = fruits.find((item) => {
  returnitem === "cherry";
})
console.log(result); */

/*let result = fruits.find(function (item) {
  return item === "manago";
})
console.log(result); */

// flat()
/*let products = ["iPhone","nokia",["infinite","oppo",["vivo","laptop",["haider","hsoso"]]]];
// let test1 = products.flat(1);
// let test1 = products.flat(2);
let test1 = products.flat(Infinity);
console.log(test1); */

// sort()
/*let a = [10,1,5,20];
console.log(a);
let result = a.sort();
console.log(result);

let names = ["Haider","Ali","Ghazanfar","Raza","Muhammmad"];
console.log(names);
let test = names.sort();
console.log(test);

// In ascending order
let arr = a.sort((a,b) => {
  // console.log(a,b);
  return a - b;
});
console.log(arr);

// In descending order
let arr1 = a.sort((a,b) => {
  return b - a;
});
console.log(arr1); */

// ************ Array iteration methods or Functional array methods ***********
// map()
let arr = [1,2,3,4,5,6,7,8,9,10];
/*let newArr = arr.map(function (ele,index,arr) {
  console.log(ele,index,arr);
  return ele;
}); */

/*let newArr = arr.map(function (ele,index) {
  console.log(ele,index);
  return ele;
});
console.log(newArr); */

/*let newArr = arr.map(function (ele) {
  console.log(ele);
  return ele;
});
console.log(newArr); */

// filter()
/*let filterArr = arr.filter((elem,index,arr) => {
  // return elem % 2 === 0;
  // return elem * 2;
  return elem > 5;
})
console.log(filterArr); */

// forEach()
/*arr.forEach((elem) => {
  console.log(elem * 2);
})
console.log(arr); */
 /*arr.forEach((elem,index) => {
  arr[index] = elem * 2;
});
console.log(arr); */ 

//reduce()
let result = arr.reduce((acc,curr) => {
  return acc + curr;
},10);
console.log(result);






