// ***** Q44. Guess the Output:
/*let date = new Date(0);
// console.log(date.toLocaleString());
console.log(date.toString()); */

// ****** Q45. Validate that a user selected date range is no longer than 30 days.
/*let nowDate = new Date('2026-10-01'); // YYYY-MM-DDTHH:mm:ss.sssZ
// console.log(date);
// console.log(date.toLocaleString());
let userDate = new Date('2026-12-01');

let diff = userDate - nowDate;
let numOfDays =  Math.floor(diff / 1000 / 60 / 60 / 24);
if(numOfDays > 30) {
  console.log("30 days are completed!!!");
} else {
  console.log("Welcome for apply!!!");
} */

// ******** Q46. Calculate the difference b/w two dates in the form of "_years_months_days_hours_minutes_sec".

/*let startingDate = '2025-04-28T08:23:13.234Z';
let endingDate = '2026-07-23T09:24:12.3234Z';

function takeDifference(start, end) {
  let startDate = new Date(start);
  let endDate = new Date(end);
  
  let diff = (endDate - startDate) / 1000;

  let years = Math.floor(diff /( 60 * 60 * 24 * 365));
  diff = diff % (60 * 60 * 24 * 365);

  let month = Math.floor(diff / (60 * 60 * 24 * 30));
  diff = diff % (60 * 60 * 24 * 30);

  let days = Math.floor(diff / (60 * 60 * 24));
  diff = diff % (60 * 60 * 24);

  let hours = Math.floor(diff / (60 * 60));
  diff = diff % (60 * 60);

  let minutes = Math.floor(diff / (60));
  diff = diff % (60);

  let second = Math.floor(diff);
  
  return `${years} years ${month} months ${days} days ${hours} hours ${minutes} minutes ${second} second `

}
let difference = takeDifference(startingDate,endingDate);
console.log(difference);  */

/*let {DateTime} = require('luxon');

function takeDifference(start, end) {
  let startDate = DateTime.fromISO(start);
  let endDate = DateTime.fromISO(end);

  let diff = endDate.diff(startDate,['years','months','days','hours','minutes','seconds','milliseconds']);
  

  let {years,months,days,hours,minutes,seconds,milliseconds} = diff;
  return `${years} years ${months} months ${days} days ${hours} hours ${minutes} minutes ${seconds} second ${milliseconds} miliseconds `
}
let startingDate = '2025-04-28T08:23:13.234Z';
let endingDate = '2026-07-23T09:24:12.3234Z';

let difference = takeDifference(startingDate, endingDate);
console.log(difference);  */

// ******* Q47. Add or substract n days from a given date(e.g add 7 days to "2025-10-15")
/*let n = 25;
let startingDate = new Date('2026-04-28T08:23:13.234Z');
let newDateTimeStamps = startingDate.getTime() + n * 24 * 60 * 60 * 1000;
let newDate = new Date(newDateTimeStamps);
console.log(newDate); */

// ******* Q48. Calculate the user's age from their date of birth.
/*let userDateOfBirth = new Date('2004-08-15');
let currentDate = new Date();
let age = currentDate.getFullYear() - userDateOfBirth.getFullYear();
let monthDiff = currentDate.getMonth() - userDateOfBirth.getMonth();
let daysDiff = currentDate.getDay() - userDateOfBirth.getDay();

if(monthDiff < 0 || (monthDiff === 0 && daysDiff < 0)) {
  age--;
}
console.log(age) */

// ******* Q49 Write a formatDate(dateStr) function that returns a user-friendly format like Jan 1,2026.Why is it better to centralize this logic in a utility?
/*let date = '2026-07-23T09:24:12.3234Z';
function formatDate(dateStr) {
  let date = new Date(dateStr);
  return date.toLocaleDateString('en-PK', {
    weekday : 'long',
    month : 'short',
    day : 'numeric',
    year : 'numeric'
  });
}
let formatedDate = formatDate(date);
console.log(formatedDate) */

// ******* Q50. What are the different options and parameters available in toLocalString and toLocaleDateString etc to format date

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
