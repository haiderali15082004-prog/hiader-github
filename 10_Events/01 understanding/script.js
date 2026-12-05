/*
let grandParent = document.querySelector('.grand-parent');
let parent = document.querySelector('.parent');
let child = document.querySelector('.child'); */

// ************** by default the bubbling phase **************

// grandParent.addEventListener('click', function(){
//   alert("grand-parent clicked!!!");
// })

// parent.addEventListener('click', function() {
//   alert("parent clicked!!!");
// })

// child.addEventListener('click', function() {
//   alert("child clicked!!!");
// })

// ************** capturing phase  *****************

// grandParent.addEventListener('click', function(){
//   alert("grand-parent clicked!!!");
// },true)

// parent.addEventListener('click', function() {
//   alert("parent clicked!!!");
// },true)

// child.addEventListener('click', function() {
//   alert("child clicked!!!");
// },{capture : true})



/*grandParent.addEventListener('click', function(){
  alert("grand-parent clicked!!!");
},true)

grandParent.addEventListener('click', function(){
  alert("grand-parent clicked!!!");
})

parent.addEventListener('click', function() {
  alert("parent clicked!!!");
},true)

parent.addEventListener('click', function() {
  alert("parent clicked!!!");
})

child.addEventListener('click', function() {
  alert("child clicked!!!");
},true)

child.addEventListener('click', function() {
  alert("child clicked!!!");
}) */


/*grandParent.addEventListener('click', function(){
  alert("grand-parent clicked!!!");
})
parent.addEventListener('click', function() {
  alert("parent clicked!!!");
},true)
child.addEventListener('click', function() {
  alert("child clicked!!!");
},true) */


/* **************  event.target v/s event.currentTaget v/s this  ***************             */

/*grandParent.addEventListener('click', function(eventObj) {
  console.log("Grand Parent");
  console.log(eventObj.target);
  console.log(eventObj.currentTarget);
})
parent.addEventListener('click', function(eventObj) {
  console.log("Parent");
  console.log(eventObj.target);
  console.log(eventObj.currentTarget);
}) 
child.addEventListener('click', function(eventObj) {
  console.log("Child");
  console.log(eventObj.target);
  console.log(eventObj.currentTarget);
}) */

  //          this
/*parent.addEventListener('click', function(eventObj) {
  console.log("Parent");
  console.log(eventObj.target);
  console.log(eventObj.currentTarget);
  console.log(this);
}) /*

/* *****************  How to stop Bubbling and Capturing? ******************          */

/*grandParent.addEventListener('click', function(eventObj) {
  console.log("Grand Parent");
  console.log(eventObj.target);
  console.log(eventObj.currentTarget);
  // eventObj.stopPropagation();
})
parent.addEventListener('click', function(eventObj){
  console.log("This is an other click event");
})
parent.addEventListener('click', function(eventObj) {
  console.log("Parent");
  console.log(eventObj.target);
  console.log(eventObj.currentTarget);
  eventObj.stopPropagation();
  // eventObj.stopImmediatePropagation();
}) 
parent.addEventListener('click',function (eventObj) {
  console.log("This is third click event");
})
child.addEventListener('click', function(eventObj) {
  console.log("Child");
  console.log(eventObj.target);
  console.log(eventObj.currentTarget);
}) */

let container = document.querySelector('.container');
// container.childNodes.forEach((elem) => {
//   elem.addEventListener('click', () => {
//     console.log(elem.innerText);
//   })
// })

container.addEventListener('click', function(event) {
  let targetElem = event.target;
  // if(event.target.classList.contains('box')) {
  if(targetElem.className === 'box') {
    console.log(targetElem.textContent);
  }
})