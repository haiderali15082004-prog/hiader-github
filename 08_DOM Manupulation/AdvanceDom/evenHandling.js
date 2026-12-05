// let firstButton = document.querySelector('.firstBtn');
// console.log(firstButton);

/*firstButton.onclick = () => {
  console.log("mai property method wala click hun");
}

firstButton.ondblclick = () => {
  console.log("mai property method wala double click ho");
}

firstButton.addEventListener('click', () => {
  console.log("1st even Listener!!!");
})

firstButton.addEventListener('click', () => {
  console.log("2nd event Listener!!!");
}) */

/*let showConsole = function () {
  console.log("Hello !!!"); 
}

firstButton.addEventListener('click',showConsole);

firstButton.removeEventListener('click',showConsole); */

/*firstButton.addEventListener('click',function(event) {
  // console.log(event);
  // console.log(event.type);
  console.log(event.target);
}) 

let showConsole = function (eventObj) {
  console.log(eventObj); 
}
firstButton.addEventListener('click',showConsole); */


/*  ************     Mouse Events  **************    */

// let firstButton = document.querySelector('.firstBtn');
// let box = document.querySelector('.box');

/*firstButton.addEventListener('click', function () {
  console.log("Mouse clicked!!!");
})

firstButton.addEventListener('dblclick', function () {
  console.log("Mouse is double clicked!!!");
})

firstButton.addEventListener('mousedown',function () {
  console.log("mouse down");
})

firstButton.addEventListener('mouseup',function () {
  console.log("mouse up");
})

box.addEventListener('mouseenter', function () {
  console.log("Mouse entered the box");
})

box.addEventListener('mouseout', function () {
  console.log("Mouse leave out the box");
})  */

/*box.addEventListener('mouseover',function () {
  console.log("Mouse is over the box");
})

box.addEventListener('mouseout', function () {
  console.log("Mouse is out the box");
})

box.addEventListener('mousemove', function () {
  console.log("Mouse is moved in the box");
})

box.addEventListener('contextmenu',function () {
  console.log("Right mouse button is clicked!!!");
})

box.addEventListener('auxclick', () => {
  console.log("Right clicked the mouse!!!");
}) */

/*   ************      Keyboard Events     ************        */

/* let firstButton = document.querySelector('.firstBtn');

firstButton.addEventListener('keypress', () => {
  console.log("Key is pressed");
})

firstButton.addEventListener('keydown', () => {
  console.log("key down pressed!!!");
})

firstButton.addEventListener('keyup', () => {
  console.log("key is released!!!");
}) */


/*   ************      Form Events     ************        */

// let nameInput = document.querySelector('.name');
// let form = document.querySelector('form');
// let submitBtn = document.querySelector('.submitBtn');

// submitBtn.addEventListener('submit', function(e) {
/*form.addEventListener('submit', function(e) {
  e.preventDefault();
  console.log("submitted!!!");
}) 

form.addEventListener('reset', function(e) {
  e.preventDefault();
  console.log("reset!!!");
}) */

/*nameInput.addEventListener('focus',() => {
  console.log("Name input form is focus!!!");
})

nameInput.addEventListener("blur", () => {
  console.log("Blured!!!");
}) */

/*nameInput.addEventListener('input', () => {
  // console.log("Input is coming!!!");
  console.log(nameInput.value);
}) */

/*nameInput.addEventListener('change', () => {
  console.log(nameInput.value);
}) */

/*   ************      Touch Events     ************        */
/*let box = document.querySelector('.box');
box.addEventListener('touchmove', () => {
  console.log("Mobile touch move is working!!!");
})

box.addEventListener('touchstart', () => {
  console.log("Mobile screen touch start is working!!!");
})

box.addEventListener('touchend', () => {
  console.log("Mobile screen touch end is working!!!");
})

box.addEventListener('touchcancel', () => {
  console.log("Mobile screen touch cancek is working!!!");
}) */

/*   ************      Window Events     ************        */
/*window.addEventListener('scroll', () => {
  console.log("Scroll is working!!!");
}) 

window.addEventListener('resize', () => {
  console.log("Resize is working!!!");
})

window.addEventListener('load', () => {
  console.log("");
})

window.addEventListener('DOMContentLoaded', () => {
  console.log("");
}) */


/*   ************      Clipboard Events     ************        */
/*let h1 = document.querySelector('h1');
h1.addEventListener('copy', () => {
  console.log(window.getSelection().toString());
}) 

h1.addEventListener('cut', () => {
  console.log(window.getSelection().toString());
})

h1.addEventListener('past', () => {
  console.log(window.getSelection().toString());
}) */



