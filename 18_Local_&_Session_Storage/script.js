
// *********** setting data
/* localStorage.setItem('name','Haider Ali');
  sessionStorage.setItem('sessionId', 'haider123'); */

// ********** getting data
/* localStorage.getItem('name');
 sessionStorage.getItem('sessionId'); */

// *********** removing data
/* localStorage.removeItem('name');
sessionStorage.removeItem('sessionId'); */

// *********** Clearing all data
/*localStorage.clear();
sessionStorage.clear(); */

// ************** Storing objects
/*let obj = {
  name : 'Haider Ali',
  age : 23,
}
localStorage.setItem('userData', JSON.stringify(obj));
JSON.parse(localStorage.getItem("userData"));

sessionStorage.setItem('userData', JSON.stringify(obj));
JSON.parse(sessionStorage.getItem('userData')); */

// *********** Getting key

// Get the key name at given index
/*localStorage.key(2);
'gender'
localStorage.key(3);
null */

// ************ Getting lenght
// Getting the lenght of localStorage using "length" property
/* localStorage.length;
3 */


/*localStorage.setItem('isLoggedIn', false);
undefined
let isLogin = localStorage.getItem('isLoggedIn');
undefined
isLogin
'false' */


/*let isLoggedIn = false;
localStorage.setItem('isLoggedIn', JSON.stringify(isLoggedIn));
localStorage.getItem('isLoggedIn');
'false'
JSON.parse(localStorage.getItem('isLoggedIn'));
false */

/*let arr = [1,2,3,4]
undefined
localStorage.setItem('array',arr);
undefined
localStorage.getItem('array');
'1,2,3,4'

localStorage.setItem('array',JSON.stringify(arr));
JSON.parse(localStorage.getItem('arr')); */