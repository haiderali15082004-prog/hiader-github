/*let promise = new Promise((resolve, reject) => {
  // resolve("Data fetched successfully...");
  reject("Data is not fetched successfully...");
})

console.log(promise); */

/*let promise = new Promise(function (resolve,reject) {
  setTimeout(() => {
    resolve("Phone Delivered successfully!!!");
    // reject("Phone is not delivered successfully!!!");
  }, 2000);
});
console.log(promise);

// promise.then((result) => console.log(result));
// promise.catch((error) => console.log(error));
promise.then((result) => console.log(result)).catch((error) => console.log(error)); */

/* function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({
        name: "Haider Ali",
      });
      // reject("Some Thing went wrong");
    }, 4000);
  });
}

function fetchData1() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({
        product: "Samsung s23",
      });
    }, 4000);
  });
}
let result1 = fetchData();
console.log(result1);
let result2 = fetchData1();
console.log(result2);

// result.then((data) => {
//   console.log("Data is fetched successfully",data);
// }).catch((error) => {
//   console.log("Some thing went wrong", error);
// })

// ............ Promise chaining...........
console.log("Fetching data...");
fetchData()
  .then((data1) => {
    console.log("Data1 is fetched", data1);
    return fetchData1();
  })
  .then((data1) => {
    console.log("Data1 is fetched", data1);
    return fetchData1();
  })
  .then((data1) => {
    console.log("Data1 is fetched", data1);
  })
  .catch((error) => {
    console.log(error);
  }) */


  let response = fetch('https://jsonplaceholder.typicode.com/users');
  response
  .then(data => {
    console.log(data)
    return fetch('https://jsonplaceholder.typicode.com/users');
  })
  .then(data => {
    console.log(data);
  })
  .catch(error => {
    console.log(error);
  });