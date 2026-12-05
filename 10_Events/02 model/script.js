let openModelBtn = document.querySelector('.openModelBtn');
let modelContainer = document.querySelector('.modelContainer');

openModelBtn.addEventListener('click', function() {
  modelContainer.style.display = 'flex';
})


modelContainer.addEventListener('click', (event) => {
  if(event.target.className === 'modelContainer') {
    modelContainer.style.display = 'none';
  }
})