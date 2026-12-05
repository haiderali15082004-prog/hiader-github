// 1.Create a simple website with theme changing functionality.
/*let button = document.querySelector('button');
let body = document.querySelector('body');

let theme = 'light';
button.addEventListener('click', () => {
  if(theme === 'light') {
    body.style.backgroundColor = 'black';
    body.style.color = 'white';
    theme = 'black';
  } else {
    body.style.backgroundColor = 'white';
    body.style.color = 'black';
    theme = 'light';
  }
}); */

// 2.solve first question by changing css class

/*let button = document.querySelector('button');
let body = document.querySelector('body');

button.addEventListener('click', () => {
  if(body.className === 'light') {
    body.className = 'dark';
  } else {
    body.className = 'light';
  }
}); */

// 3.Solve the first question by toggle css class.
let button = document.querySelector('button');
let body = document.querySelector('body');

button.addEventListener('click', () => {
  body.classList.toggle('dark');
})