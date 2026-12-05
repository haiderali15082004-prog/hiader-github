// 1. Build an increment-decrement counter 

/*let decBtn = document.querySelector('.decBtn');
let incBtn = document.querySelector('.incBtn');
let counterValue = document.querySelector('.counterValue');

decBtn.addEventListener('click',() => {
  let value = Number(counterValue.innerText) ;
  if(value <= 1) {
    return;
  }
  counterValue.innerText = value - 1;
})
incBtn.addEventListener('click', () => {
  counterValue.innerText = Number(counterValue.innerText) + 1;
}) */

// 2.Create a simple form and display the  submitted details on the webpage.Ensure that if any field is left empty, the form should not be submitted.
let form = document.querySelector('form');
let nameInput = document.querySelector('#name');
let emailInput = document.querySelector('#email');
let submitBtn = document.querySelector('submitBtn');
let body = document.querySelector('body');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if(!nameInput.value || !emailInput.value) {
    alert("Fill all the details first");
    return;
  }

  let div = document.createElement('div');
  div.innerHTML = `
  <p>${nameInput.value}</p>
  <p>${emailInput.value}</p> 
  `
  body.append(div);
})
