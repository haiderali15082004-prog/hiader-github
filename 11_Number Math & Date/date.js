/*let date = new Date();
console.log(date);
console.log(date.toString());
console.log(date.toISOString())

console.log(Date.now());
console.log(Date.now()/1000);
console.log(Date.now()/1000/60);
console.log(Date.now()/1000/60/60);
console.log(Date.now()/1000/60/60/24);
console.log(Date.now()/1000/60/60/24/365);


let date = new Date();
console.log(date); 

let date = new Date('2026/10/20 05:40:05');
console.log(date);
console.log(date.toLocaleDateString());
console.log(date.toLocaleTimeString());
console.log(date.toLocaleString()); 

let date1 = new Date('Oct 25 2026 06:20:00');
console.log(date1); 

let date2 = new Date(2026, 9, 20, 5, 0, 0);
console.log(date2);
console.log(date2.toLocaleString()); 

console.log();
let date3 = new Date(Date.now());
console.log(date3);
console.log(date3.toLocaleString());

console.log();
let date4 = new Date(date3);
console.log(date4);
console.log(date4.toLocaleString()); 

let date = new Date();
console.log(date);
console.log(date.getFullYear());
console.log(date.getMonth());
console.log(date.getDate());
console.log(date.getDay());
console.log(date.getHours());
console.log(date.getMinutes());
console.log(date.getSeconds());
console.log(date.getTimezoneOffset()); // minutes (UTC - local date)
console.log(date.getTimezoneOffset()/60);  // minutes (UTC - local date)
console.log(date.getMilliseconds());  


let now = new Date();
console.log(now.setFullYear(2025));
console.log(now.getFullYear());
now.setMonth(0);
console.log(now);
now.setDate(1);
console.log(now); 

// ************  Working with timestamps
let date = new Date().getTime();
console.log(date/1000/60/60/24/365);

let timeStamps = Date.now();
console.log(timeStamps); 

// ************* Formatting Dates
let date = new Date();
console.log(date.toISOString());
console.log(date.toString());
console.log(date.toDateString());
console.log(date.toTimeString());
console.log();
console.log(date.toLocaleString());
console.log(date.toLocaleDateString());
console.log(date.toLocaleTimeString());
console.log();  
console.log(date.getUTCDate());
console.log(date.getUTCFullYear()); 

// ************ Custom Formatting (like dd/mm/yyyy)
let date = new Date();
let formatedDate = `${date.getDate()} day ${date.getMonth()+ 1} month ${date.getFullYear()} year`;
console.log(formatedDate);  */



/* *********************** Calculation on timestimps ************************ */
/*console.log(Date.now());

let date = new Date();
console.log(date);
console.log(date.getTime());

let newDate = new Date(1792637792674);
console.log(newDate);
console.log(newDate.toLocaleString()); */

// ********************** Adding or Substracting time
/*let currentTime = Date.now();
console.log(currentTime);

let tenMin = 1000 * 60 * 10;
console.log(tenMin);

let updatedTime = currentTime + tenMin;
console.log(updatedTime);

let date = new Date(updatedTime);
console.log(date);
console.log(date.toLocaleString());

let towHors = 1000 * 60 * 60 * 2;
let time = currentTime + towHors;
console.log(time);

let test = new Date(time);
console.log(test);
console.log(test.toLocaleString()); */

// ******************* Calculating difference between Dates
/*let date1 = new Date("2026-09-01T00:00:00");
console.log(date1);

let date2 = new Date("2023-02-01T00:00:00");
console.log(date2);

let diffInYears = date1.getFullYear() - date2.getFullYear();
console.log(diffInYears);

let diffInMonth = date1.getMonth() - date2.getMonth();
console.log(diffInMonth);

let diffInMili = date1 - date2;
console.log(diffInMili);

let diffInHor = diffInMili / (1000 * 60 * 60 * 24 * 365);
console.log(diffInHor);

console.log(Math.round(diffInHor));
console.log(Math.floor(diffInHor)); */

// *********************** Converting Miliseconds to Human Units
/*let mili = 65000;
// let minutes = Math.round(mili / 1000 / 60)
let minutes = Math.round(mili / (1000 * 60));
console.log(minutes);
let second = (mili % 60000) / 1000;
console.log(second);
console.log(`${minutes} min ${second} sec`); */

// *********************** Locale & Options
let date = new Date();
   // *************************   syntax  **************************
// date.toLocaleString(locales, options)
// date.toLocaleDateString(locales, options)
// date.toLocaleTimeString(locales, options)


const event = new Date(Date.UTC(2012, 11, 20, 3, 0, 0));
const options = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};

console.log(event.toLocaleDateString("de-DE", options));
// e.g., "Donnerstag, 20. Dezember 2012"
console.log(event.toLocaleDateString("ar-EG", options));
// e.g., "الخميس، ٢٠ ديسمبر، ٢٠١٢"
console.log(event.toLocaleDateString(undefined, options));
// Uses browser's default locale
console.log(event.toLocaleDateString("en-IN", options));
// Thursday, 20 December 2012
console.log(event.toLocaleDateString("en-BG", options));
// Thursday, December 20, 2012
console.log(event.toLocaleDateString("fr-FR", options));
// jeudi 20 décembre 2012
console.log(event.toLocaleDateString("ur-UR", options));
// جمعرات، 20 دسمبر، 2012







