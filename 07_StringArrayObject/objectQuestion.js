// 1. Create a person object with properties: name,age and city.then
/*let person = {
  name : "Haider",
  age : 20,
  city : "DG Khan",
}

// a) Log each property as: value of "name" property is "Haider" using loop.
for(let key in person) {
  console.log(`Value of ${key} is ${person[key]}`);
}

// b) Add new property called email to person objec.
person.email = "Haider@gmail.com";
console.log(person);

// c) Delete "city" property from person object.
delete person.city;
console.log(person); */

// 2.Create a function that takes an object with firstName,middleName,lastName properties and return the full name.
/*let obj = {
  firstName : "Haider",
  middleName : "Ali",
  lastName : "Khan",
}

let convertToFullName = (param) => {
  return `${param.firstName} ${param.middleName} ${param.lastName}`;
}
let fullName = convertToFullName(obj);
console.log(fullName); */

// 3.Write a function that takes objects and return the number of properties in an object.
/*let obj = {
  name : "haider",
  age : 20,
  city : "DI Khan",
}
let noOfKeys = Object.keys(obj).length;
console.log(noOfKeys); */

// 4.Write a function that return an array of names of users who has the role of "admin".
/*const users = [
  { name: "Haider", role: "admin" },
  { name: "Ali", role: "user" },
  { name: "Abbas", role: "admin" },
  { name: "Muhammad", role: "superAdmin" },
  { name: "Amir", role: "admin" },
];
function filterArray(arr,role) {
  let filteredItem = users.filter((item) => {
    return item.role === "admin";
  });
  let resultArray = filteredItem.map((item) => {
    return item.name;
  });
  return resultArray;
}
let resultArray = filterArray(users,'admin');
console.log(resultArray); */

// 5.Write a function serachProducts(products,searchKeyword) that return an array of products whose names includes the given serachKeyword(case-insensitive)
/*const products = [
  {id : 1, name : "iPhone 14"},
  {id : 2, name : "Samsung Galaxy"},
  {id : 3, name : "Google Pixel"}
];
function searchProducts (products,searchKeyword) {
  let filteredArray = products.filter((item => {
    return item.name.toLowerCase().includes(searchKeyword.toLowerCase());
  }))
  return filteredArray;
}
let searchItem = searchProducts(products,"iP");
console.log(searchItem); */

// 6.Write a function groupByPost(comments) that returns an object grouping comments by postId.
const comments = [
  {postId :1 , text : "Greate Post!"},
  {postId :2 , text : "Thanks!"},
  {postId :1 , text : "Very helpfull!"},
]

function groupByPost(comments) {
  let groupedComments = {};

  comments.forEach(element => {
    let {postId, text} = element;
    if(groupedComments.hasOwnProperty(postId)) {
      groupedComments[postId].push(text);
    } else {
      groupedComments[postId] = [text];
    }
  });
  console.log(groupedComments);
}
groupByPost(comments); 

// 7.Write a function buildQuery(params) that returns
/*const params = {
  search : "laptop",
  page : 2,
  sort : "price",
}

function createUrl(params) {
  let url = "";
  for(let key in params) {
    url = url + `${key}=${params[key]}&`
  }
  let finalUrl = url.slice(0,url.length-1);
  return finalUrl;
}
let url = createUrl(params);
console.log(url); */

