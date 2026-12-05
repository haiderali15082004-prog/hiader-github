// Synchronous Programming
/*console.log("task 1");
console.log("task 2");
for(let i = 0; i< 100000; i++) {
  console.log(i);
}
console.log("task 3");
console.log("task 4");
console.log("task 5"); */

// Asynchronous Programming
/*console.log("First task");
setTimeout(() => {
  console.log("async task");
},4000);
console.log("Second task");
console.log("Third task"); */

/*setTimeout(() => {
  console.log("Task 1");
},6000);
setTimeout(() => {
  console.log("Task 2");
}, 3000);
setTimeout(() => {
  console.log("Task 3");
},5000); */

/*console.log("Task 1");
console.log("Task 2");
setTimeout(() => {
  for(let i = 0; i <= 40000; i++) {
    console.log(i);
  }
}, 100);
console.log("Task 3");
console.log("Task 4");
console.log("Task 5"); */

async function fetchDate()  {
let data = await fetch("https://jsonplaceholder.typicode.com/users");
console.log(await data.json()); // It logs a Promise, not actual data
}
fetchDate();
console.log("Task 1");
console.log("Task 2");
