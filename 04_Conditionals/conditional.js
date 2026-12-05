/*console.log("Conditional statement");

let productsInStock = 3;
if(productsInStock <= 0) {
  console.log("Product is out of stock");
} else {
  console.log("Product is in stock");
}

let weather = "rainy";
if(weather === "rainy") {
  console.log("Take an umbella");
} else {
  console.log("Enjoy the sunshine");
}

let temperature = 30;
if(temperature >= 30) {
  console.log("It's hot outside!!!")
}

let age = 22;
if(age < 18) {
  console.log("You can not drive");
} else {
  console.log("You can drive");
} */

let score = 90;
if(score >= 90) {
  console.log("Graid : A");
} else if(score >= 80) {
  console.log("Graid : B");
} else if(score >= 70) {
  console.log("Graid : C");
} else {
  console.log("You need to study more")
}


let age = 19;
let hasId = true;
if(age >= 18) {
  if(hasId) {
    console.log("You can enter the club");
  } else {
    console.log("You need the id card");
  }
} else {
  console.log("You are too younge you can enter the club");
}

let color = "green";
switch(color) {
  case "red":
    console.log("Stop!");
    break;
  case "yellow" :
    console.log("Caution");
    break;
  case "green" :
    console.log("Go");
    break;
  default :
    console.log("Unknown color!");
}

let isLoggedIn = true;
let message = isLoggedIn ? "Welcome back!" : "Please log in";
console.log(message);
