// callback is a function
// callback is a function passed as an argument in an other function.
// Higher Oder Function is a function that takes an other function as an argument.

// ************** Example 1
/*function hod(name, callback) {
  callback(name);
}

function printName(name) {
  console.log("Hello ", name);
}

hod("Haider Ali", printName); */


// *********** Example 2
/*function calculate(a, b, callback) {
  callback(a,b);
}

function sum(a,b) {
  console.log(a + b);
}

function subtract(a,b) {
  console.log(a - b);
}

function multiply(a,b) {
  console.log(a * b);
}

calculate(5,3, sum);
calculate(5,3, subtract);
calculate(5,3, multiply); */


// ************ Example 3 (async)
/*console.log("1. Start Fetching data...");

function fetchData(processData) {
  setTimeout(() => {
    console.log("2. Data fetched from server");
    processData();
  },3000);
}

function processData() {
  console.log("3. Now processing the data...");
}

fetchData(processData);

console.log("4. Do other things while waiting"); */

// **************** Example 4 (async)
// callback hell (example)
/*function getData(data,callback) {
  setTimeout(() => {
    console.log(data);
    if(callback) {
      callback();
    }
  }, 3000);
}
console.log("Fetching first data...");

getData('1st data', ()=> {
  console.log("Fetching 2nd data...")
  getData('2nd data', ()=> {
    console.log("Fetching 3rd data...");
    getData('3rd data', () => {
      console.log("Fetching 4th data...");
      getData('4th data');
    });
  });
});
*/


// Real World Scenario of Callback
// Note:- Never try to understand, if you want to live long

function getUsers(callback) {
  const xhr = new XMLHttpRequest();
  xhr.open('GET','https://jsonplaceholder.typicode.com/users');

  xhr.onload = function () {
    if(xhr.status === 200) {
      const users = JSON.parse(xhr.responseText);
      callback(null, users);
    } else {
      callback(`Error: ${xhr.status}`);
    }
  };

  xhr.onerror = function () {
  callback('Network error');
};

xhr.send();
}

function showData (err, data) {
  if(err) {
    console.log("Failed : ", err);
  } else {
    console.log("Success : ", data);
  }
}

// Using the function
getUsers(showData);


