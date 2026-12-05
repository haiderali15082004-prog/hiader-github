/*console.log("Hello world!!!");
console.log(document);

console.dir(document);

console.log(document.querySelectorAll('div')); */

/*         ****** Selection ******           */

// Selecting with tag
/*let a = document.getElementsByTagName("div");
console.log(a); */

// Selecting with id
/*let b = document.getElementById("heading");
console.log(b); */

// Selecting with class
/*let c = document.getElementsByClassName("hi");
console.log(c); */

// Query selector
/*console.log(document.querySelector(".hi"));
console.log(document.querySelector("#heading"));
console.log(document.querySelector("div")); */

/*console.log(document.querySelectorAll(".hi"));
console.log(document.querySelectorAll("#heading"));
console.log(document.querySelectorAll("div")); */

/*let hello = document.querySelector('#hello');
console.log(hello);

console.log(hello.firstChild)
console.log(hello.lastChild);  
console.log(hello.children);
console.log(hello.childNodes); */

/*        ********* Manipulating the HTML **********               */

/*let h2 = document.getElementsByTagName('h1')[0];
console.log(h2); */
/*let h1 = document.querySelector('h1');
console.log(h1);
console.log(h1.tagName); // it return tagName only
console.log(h1.nodeName); // it can return tagName, comment node, text node
console.log(h1.firstChild.tagName)
console.log(h1.firstChild.nodeName);

h1.innerText = "Hello world How are you!";
console.log(h1.innerText);
console.log(h1.textContent) */

// let h1 = document.querySelector('h1');
/*console.log(h1.innerHTML);
console.log(h1.innerHTML = '<p>Hello Sir how are you </p>');
console.log(h1.firstChild); */

/*console.log(h1.tagName);
console.log(h1.nodeName);
console.log(h1.innerText);
console.log(h1.textContent);
console.log(h1.innerHTML); */


/*    ********** Inserts Elements (Additions of Elements) **********        */
/* let div = document.querySelector('div');

let elem = document.createElement('p');
elem.innerText = "New Paragraph";

div.append(elem);

let otherElem = document.createElement('p');
otherElem.innerText = "Other new paragraph";
div.prepend(otherElem);

let firstElem = document.createElement('p');
firstElem.innerText = "Paragraph before div";
div.before(firstElem);

let secondElem = document.createElement("p");
secondElem.innerText = "Paragraph after div";
div.after(secondElem);

let thirdElem = document.createElement("p");
thirdElem.innerText = "Paragraph that is added inside, outside or specific index";
// div.insertAdjacentElement("afterbegin",thirdElem);
// div.insertAdjacentElement("beforeend",thirdElem);
div.insertAdjacentElement("beforebegin",thirdElem);
// div.insertAdjacentElement("afterend",thirdElem);

/*      *********** delection of Elements ***********                  */
// div.remove();

/* // let a = div.children;
let a = div.children[2];
// let a = div.children.length - 1;
console.log(a); 
a.remove(); */

/*  ***************** Parent Node ***************   */

/*let alpha = document.querySelector("#alpha");
console.log(alpha);
alpha.style.backgroundColor = 'red';

let elem = document.createElement('p');
elem.innerText = "New Paragraph"; */

/*let parentNode = alpha.parentNode;
// parentNode.append(elem); // #text #comment #element
console.log(parentNode);

let newElem = document.createElement('div');
newElem.innerText = "Hello";
// parentNode.replaceChild(newElem,alpha);

let x = parentNode.childNodes;
console.log(x);
let a = parentNode.children[2];
console.log(a);

// parentNode.insertBefore(newElem,a)
// parentNode.appendChild(newElem,a);
parentNode.removeChild(a); */


/*  ***************** Attributes ******************   */
/*let div = document.querySelector('.box');
console.log(div); */
/*console.log(div.attributes);
console.log(div.attributes.class);
console.log(div.attributes.class.value);

console.log(div.getAttribute("class"));
console.log(div.getAttribute("title"));
console.log(div.getAttribute("classiuwiwiueu")); */

/*div.setAttribute('class','random');
console.log(div.attributes);
console.log(div.attributes.class);
console.log(div.attributes.class.value); */

/*let classValue = div.getAttribute('class');
console.log(classValue);

div.setAttribute('class', `${classValue} random`);
console.log(div.attributes.class);
console.log(div.attributes.class.value); */


/*let node = document.querySelector('#btn');
// node.style.backgroundColor = blue;

let beforeStyle = node.getAttribute('style');
console.log(beforeStyle);
node.setAttribute('style','background-color : red');

let afterStyle = node.getAttribute('style');
console.log(afterStyle); */


/*          *************** Manipulating CSS **************              */
let div = document.querySelector('div');

/*     **************     Using attribute method ************** */
// div.setAttribute('class','redBg');
// div.setAttribute('style','background-color : red');

/*    **************      Using style property  ***************     */
// div.style.backgroundColor = 'blue';
// div.style.fontSize = '50px';

/*   **********   Using ccsText property ***************            */
// div.style.cssText = 'background-color : red; font-size : 60px';

/*   **********     Using className property  **************        */
// console.log(div.className);
// div.className = 'redBg';
// console.log(div.className);

/*     ************ Using classList property ************                */
div.classList.add('redBg');
console.log(div.className);
div.classList.add('blueBg');
console.log(div.className);

div.classList.remove('blueBg');
console.log(div.className);

// let isAvailable = div.classList.contains('blueBg');
let isAvailable = div.classList.contains('redBg');
console.log(isAvailable);

div.classList.toggle('blueBg');
console.log(div.className);
div.classList.toggle('blueBg');
console.log(div.className);








