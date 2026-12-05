// 1.Write a regular function that takes string and return it with the first letter capitalized

/*function capitalizeFirstLetter(str) {
  console.log(str.charAt().toUpperCase() + str.slice(1));
}
capitalizeFirstLetter("haider"); */

// 2.Show an alert message that says"Please login" after 5 seconds on your website.
/*setTimeout(function () {
  alert("Please login");
}, 5000);

setTimeout(() => {
  alert("Please login");
}, 5000); */

// 3.Makes an arrow function that takes a price and discount, and return the price after discount.
/*let calculateDiscountedPrice = (price,discount) => {
  let discountedPrice = price - (price * (discount/100));
  return discountedPrice;
}
let result = calculateDiscountedPrice(100,20);
console.log("Result : " + result); */

// 4.Create a function that build a full name from user name
/*function generateUserName(fullName) {
  return "@" + fullName;
}
console.log(generateUserName("HaiderAli")); */

// 5.Write a function that takes a traffic light color and gives the correct instruction
function generateInstructions(color) {
  if(color === `green`) {
    return "go";
  } else if (color === `red`) {
    return "stop";
  } else if (color === `yellow`) {
    return "caution";
  } else {
    console.log("Invalid color");
  }
}
let instruction = generateInstructions("red");
console.log(instruction);
