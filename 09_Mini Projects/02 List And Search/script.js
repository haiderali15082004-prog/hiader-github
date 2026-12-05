let userContainer = document.querySelector('.userContainer');
let searchInput = document.querySelector('#searchInput');

const users = [
  {
    profileUrl : 'https://thumbs.dreamstime.com/z/models-walk-runway-wearing-perry-ellis-fall-new-york-ny-february-metropolitan-west-february-new-york-city-51257557.jpg',
    name : 'Haider',
    email : 'haider@gmail.com'
  },
  {
    profileUrl : 'https://thumbs.dreamstime.com/z/models-walk-runway-wearing-perry-ellis-fall-new-york-ny-february-metropolitan-west-february-new-york-city-51257557.jpg',
    name : 'Mohsin',
    email : 'mohsin@gmail.com'
  },
  {
    profileUrl : 'https://thumbs.dreamstime.com/z/models-walk-runway-wearing-perry-ellis-fall-new-york-ny-february-metropolitan-west-february-new-york-city-51257557.jpg',
    name : 'Ali',
    email : 'ali@gmail.com'
  },
  {
    profileUrl : 'https://thumbs.dreamstime.com/z/models-walk-runway-wearing-perry-ellis-fall-new-york-ny-february-metropolitan-west-february-new-york-city-51257557.jpg',
    name : 'muhammad',
    email : 'muhammad@gmail.com'
  }
]

function renderUsers(arr) {
  userContainer.innerHTML = '';
  arr.map(function (obj) {

  let {profileUrl,name,email} = obj;
  console.log(profileUrl,name,email);

  let divElem = document.createElement('div');
  divElem.className = 'userItem'
  divElem.innerHTML = `
  <div class="image">
            <img
              src=${profileUrl}
              alt="error loading image"
            />
          </div>
          <div class="userDetails">
            <h3>${name}</h3>
            <p>${email}</p>
          </div>
  `
  userContainer.append(divElem);
})
}

renderUsers(users);

function handleSearch(e) {
  let searchValue = e.target.value;
  let filteredUsers = users.filter(obj => {
    return(
      obj.name.toLowerCase().includes(searchValue.toLowerCase())
      || obj.email.toLowerCase().includes(searchValue.toLowerCase())
    ) 
  })
  renderUsers(filteredUsers);
}

searchInput.addEventListener('input',handleSearch);