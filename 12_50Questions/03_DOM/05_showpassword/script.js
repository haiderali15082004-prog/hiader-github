let button = document.querySelector('button');
let passwordInput = document.querySelector('#password');

button.addEventListener('click', ()=> {
  let passwordType = passwordInput.type;
  console.log(passwordType)
  passwordInput.type = passwordType === 'password' ? 'text' : 'password'
  console.log(passwordInput.type);
  button.innerText = passwordType === 'password' ? 'Hide' : 'Show'
})