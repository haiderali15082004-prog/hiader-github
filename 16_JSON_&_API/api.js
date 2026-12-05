async function fetchData() {
  // let response = await fetch('https://jsonplaceholder.typicode.com/users/2');

  // let response = await fetch('https://newsapi.org/v2/everything?q=tesla&from=2026-10-25&sortBy=publishedAt&apiKey=5e18b423a3314f0fafad3fbc5a91944f');

  let location = "Pakistan";
  
  // let response = await fetch('http://api.weatherapi.com/v1/current.json?key=36a8c00a35ad425e8c131219262511&q=London&aqi=yes');
  let response = await fetch(`http://api.weatherapi.com/v1/current.json?key=36a8c00a35ad425e8c131219262511&q=${location}&aqi=yes`);

  console.log(await response.json());
}

fetchData();
