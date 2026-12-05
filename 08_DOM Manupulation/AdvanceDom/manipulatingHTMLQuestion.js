// 1.Create a paragraph with text and background color and font color using javascript.
/*let p = document.createElement('p');
console.log(p);

p.innerText = "Hello world";
console.log(p);

/*p.style.backgroundColor = 'red';
p.style.color = 'green'; */
/*p.setAttribute('style','background-color : black ; color : green');

let body = document.querySelector('body');

body.insertAdjacentElement('afterbegin',p);

// 2.Insert a button with text "click me" as the first element inside the paragraph created 1st question.

let button = document.createElement('button');
button.innerText = 'click me';

p.prepend(button); */

// 3.Create a <div> tag in html and give it a class & some stying.Now create a new class in CSS and try to append this class to the <div> element.
/*let div = document.querySelector(".box");
div.setAttribute('class',`${div.getAttribute('class')} box2`);
console.log(div.getAttribute('class')); */

// 4.Create a function that takes node and newTagName and replace the node from new node with changed tag name in the DOM.

function changeTagName(oldNode, newTagName) {
  if(oldNode instanceof Element) {
    let p = document.createElement(newTagName);
    p.innerHTML = oldNode.innerHTML;
    for(let attr of oldNode.attributes){
      console.log(attr.name,attr.value);
      p.setAttribute(attr.name, attr.value);
    }
    oldNode.replaceWith(p);
  } else {
    console.error("invalid node");
  }
}

let div = document.querySelector('.box');
changeTagName(div,'p');