/*console.log("Before the fetchData function");

function getData(data) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({name : 'Haider Ali',
        age : data,
      })
    }, 1000);
  })
}

async function fetchData() {
  let response1 = await getData(2);
  console.log(response1);
  let response2 = await getData(4);
  console.log(response2);
  let response3 = await getData(6);
  console.log(response3);
  let response4 = await getData(8);
  console.log(response4);
  let response5 = await getData(10);
  console.log(response5);

  console.log("Inside the fetchData function");
}

fetchData();
console.log("After the fetchData function"); */



/*async function fetchData() {
  try {
    let response = await fetch('https://jsonplaceholder.typicode.com/users');
    let data = response.json();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
}

fetchData(); */


/*(async function fetchData() {
  try {
    let response = await fetch('https://jsonplaceholder.typicode.com/users');
    let data = response.json();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
})(); */

(async function () {
  try {
    let response = await fetch('https://jsonplaceholder.typicode.com/users');
    let data = response.json();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
})();