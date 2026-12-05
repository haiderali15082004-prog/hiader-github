console.log("Hello javascript!!!");

/*
     ********** 5 phases of DOM Manupulations.  *************
     1. DOM (Document object model)
     2. Selection of HTML Elements
     3. How to change or manupulate HTML
     4. How to change CSS
     5. Event Listeners

*/

/*let a = document.querySelector("h1");
console.log(a);
a.innerHTML = "Hell friend how are your!";

let b = document.querySelector("h1");
b.style.backgroundColor = "green";

let c = document.querySelector("p");
c.addEventListener("click", function () {
  c.innerHTML = "This is paragraph number first";
  c.style.backgroundColor = "violet";
  c.style.color = "green";
  c.style.fontSize = "60px";
}) */

let box = document.querySelector('p');

let button = document.querySelector('button');
let offButton = document.querySelector('.offButton')
button.addEventListener('click', () => {
  // box.style.backgroundColor = "yellow";
  box.style.scale = 1; 
});

offButton.addEventListener('click', () => {
  // box.style.backgroundColor = "red";
  box.style.scale = 0.5;
});
