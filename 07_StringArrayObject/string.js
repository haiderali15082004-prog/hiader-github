/*let str1 = "Haider";
let str2 = 'Haider';
let str3 = `Haider`;

let alpha = "Haider" + 12 + "Ali";
let beta = "Welcome" + alpha;

console.log(str1, typeof str1);
console.log(str2, typeof str2);
console.log(str3, typeof str3);

console.log(alpha);
console.log(beta); */

/*let firstName = "Haider";
let middleName = "Ali";
let lastName = "Khan";

let fullName1 = firstName + " " + middleName + " " + lastName;
console.log(fullName1);
let fullName2 = `${firstName} ${middleName} ${lastName}`;
console.log(fullName2);

console.log(`My name is : ${fullName1}`);

let a = 10;
let b = 20;
let c = 30;
let str = `Number a = ${a} Number b = ${b} Number c = ${c}`;
console.log(str);

let gamma = `str = ${2+3+5+8-9}`;
console.log(gamma); */

/*let str = new String("Haider");
console.log(str);

let a = "Hello world";
let b = "Hello\nworld";
console.log(a);
console.log(b);

console.log(a.length);
console.log(a.length);

let c = "Hello \" world"
console.log(c);
console.log(c.length);

console.log(a[1]);
console.log(a[5]);
console.log(a[8]);

// String are immutables in JavaScript
a[3] = "u";
console.log(a);

for(let cha of a) {
  console.log(cha);
}
console.log("\n");
for(let key in a) {
  console.log(key);
} */

/*let a = "Hello world";
let x = "";
for(let ch of a) {
  x = x + ch + " ";
}
console.log(x); */

// String properties and methods in JavaScript
let str = "    Hello     "
console.log(str.length);

let upperCase = str.toUpperCase();
console.log(upperCase);

let lowerCase = str.toLowerCase();
console.log(lowerCase);

let trimedValue = str.trim();
console.log(trimedValue);

let firstName = "Haider";
let middleName = "Ali";
let lastName = "Khan";

let fullName = firstName.concat(middleName , lastName);
console.log(fullName);

let checkValueIsInclude = firstName.includes("a");
console.log(checkValueIsInclude);

let indexOfValue = firstName.indexOf("d");
console.log(indexOfValue);

let charAtValue = firstName.charAt(5);
console.log(charAtValue);

let myInfo = "I am boy. I am boy";
let replaceOneValue = myInfo.replace("boy","Girl");
console.log(replaceOneValue);

let replaceManyValue = myInfo.replaceAll("boy","girl");
console.log(replaceManyValue);

let userName = "-:HaiderAliKhanBuzdar:-";
console.log(userName.slice(2));
console.log(userName.slice(8,15));
console.log(userName.slice(8,-8));

console.log(userName.substring(-8,11));

let sentence = "My name is Haider Ali.I am student of CS";
console.log(sentence.split(" "));
console.log(sentence.split(""));
console.log(sentence.split("a"));



