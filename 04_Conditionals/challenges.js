// Challenge 1
// A website gives discount based on total shopping cart amount
/*let cartValue = 80;
let discountedCartValue;
if(cartValue < 50) {
  discountedCartValue = cartValue;
  console.log("No discount applied!")
} else if (cartValue < 100){
  discountedCartValue = cartValue - (cartValue * 0.1);
  console.log("10% discount is applied!")
} else {
  discountedCartValue = cartValue - (cartValue * 0.2);
  console.log("20% discount is applied!");
}
console.log("Your final cartValue is ", discountedCartValue);

let result = 10/3;
console.log(result.toFixed(3)); */

/*let a = 5;
let b = 4;
let c = 8;
let d = 10;
console.log("value of a is ", 5 , "value of b is ", b , "value of c is ", c , "value of d is " ,d);
console.log(`value of a is ${a} value of b is ${b} value of c is ${c} value of d is ${d}`); */

// Challenge 2
let hasSubscription = true;
let subscriptionType = "standar";

/* if(hasSubscription) {
  if(subscriptionType === "premium") {
    console.log("Access to all content");
  } else if(subscriptionType === "standar") {
    console.log("Access to limited content");
  } else {
    console.log("Unknown subscription type");
  }
} else {
  console.log("Please subscribe to access content");
} */

//           or
if(subscriptionType === "premium") {
  console.log("Access to all content");
} else if (subscriptionType === "standar"){
  console.log("Access to limited content");
} else {
  console.log("Unknown subscription type");
}