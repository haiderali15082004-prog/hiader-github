/*let date = new Date();
console.log(date);
console.log(date.toLocaleString());

console.log(typeof Array);
console.log(typeof []); */


// ****************** 1. Object Literal
/*let Student = {
  myName : "Haider",
  age : 24,
  passion : "coding",
  introduceMySelf : function () {
    // console.log(this);
    console.log(`My name is ${this.myName}, My age is ${this.age}, My passion is ${this.passion}`);
  }
}
// console.log(Student);
Student.introduceMySelf(); */

// ****************** 2. Factory Function
/*function Student(name, age, passion) {
  return {
    myName : name,
    age,
    passion,
    introduceMySelf : function () {
      console.log(`${this.myName}, ${this.age}, ${this.passion}`);
    }
  }
}

const s1 = Student("Haider",20,"Cooking");
console.log(s1);
const s2 = Student("Ali",24,"Coding");
console.log(s2);
s1.introduceMySelf();
s2.introduceMySelf(); */

// ******************** 3. Constructor Function

/*this.name = 'Haider';
this.name = 'Ali';
this.age = 45;
console.log(this); */

/*function student(name, age, passion) {
  this.name = name;
  this.age = age;
  this.passion = passion;
  return this;
}
let s1 = new student("Haider",25,"cooking");
console.log(s1);
let s2 = new student("Ali",21,"coding");
console.log(s2); */

/*function student(name, age) {
  this.name = name;
  this.age = age;
  this.greet = function () {
    console.log(`Hello, I'm ${this.name}`);
  };
}

const s1 = new student('Haider',24);
console.log(s1); */

// *************** Type of Array is constructor function ***************
// *************** Type of Date is constructor function ***************
/*let arr = new Array(1,2,3);
console.log(arr);
console.log(typeof arr);
console.log(typeof Array);
console.log(typeof Date);
*/


// *********************** Class Syntax(ES6)
class Student {
  constructor(name, age, passion) {
    console.log('Constructor function is called');
    this.name = name;
    this.age = age;
    this.passion = passion;
  }
  greet() {
    console.log(`Hey I'm ${this.name}`);
  }
}

let s1 = new Student("Haider", 24);
console.log(s1);
let s2 = new Student();
console.log(s2);
s1.greet();