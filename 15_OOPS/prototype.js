/*function Student(name, age) {
  this.name = name;
  this.age = age;
  // this.introduceMyself = function () {
  //   console.log(`My name is ${this.name}, age is  ${this.age}`);
  // }
}

Student.prototype.introduceMyself = function () {
  console.log(`My name is ${this.name}, age is  ${this.age}`);
}

console.log(Student.prototype);

const s1 = new Student("Haider",20);
console.log(s1);
s1.introduceMyself();
const s2 = new Student("Ali",25);
console.log(s2);
s2.introduceMyself(); */



/*function bankAccount(holdersName, balance = 0) {
  this.holdersName = holdersName;
  this.balance = balance;
  // this.deposit = function(balance) {
  //   console.log(`deposit : `, balance);
  // }
}

// console.log(bankAccount.prototype);
bankAccount.prototype.deposit = function(balance) {
  this.balance += balance;
}
bankAccount.prototype.withdraw = function(balance) {
  this.balance -= balance;
}
// console.log(bankAccount.prototype);


let myAccount = new bankAccount('Haider', 200);
console.log(myAccount);
// myAccount.deposit(1000);
// console.log(myAccount);
// myAccount.withdraw(200);
// console.log(myAccount);
myAccount.deposit(500);
console.log(myAccount);

/*let youAccount = new bankAccount('Ali', 400);
console.log(youAccount);
youAccount.deposit(2000)
console.log(youAccount);
youAccount.withdraw(400);
console.log(youAccount); */

/*function student(name) {
  return {
    name,
  }
}

let ob1 = student("Haider");
console.log(ob1);

let arr = [1,2,3];
console.log(typeof arr);
console.log(arr);
arr.push(4);
console.log(arr); */

class Student {
  constructor (name, age) {
    this.name = name;
    this.age = age;
  }
  introduceMyself() {
    console.log(`My name is ${this.name}, age is ${this.age}`);
  }
}

let s1 = new Student("Haider",19);
console.log(s1);
