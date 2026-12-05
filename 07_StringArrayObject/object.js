/*let girl = {
  name : "Haider",
  age : 19,
  isMarried : true
};
console.log(girl); */

/*let car = {
  name : "Toyota",
  color : "red",
  speed : 150,
  stop : () => {
    console.log("Stopping the car...");
  },
  start : function () {
    console.log("Starting the car...");
  }
};
// console.log(car);

// console.log(car.name);
// console.log(car.speed);
// car.stop();
// car.start();

console.log(car["color"]); */

/*let car = {
  "full name" : "Toyota",
  "color" : "red",
  speed : 150,
  stop : () => {
    console.log("Stopping the car...");
  },
  start : function () {
    console.log("Starting the car...");
  }
};
console.log(car["full name"]);
console.log(car["speed"]);
car["start"]();

let test = "full name";
console.log(car[test]); */

// Object using Object constructor
/*let person = new Object({
  name : "Haider",
})
person.age = 20;
console.log(person);

let literal = {
  name : "Haider",
  gender : "male",
  city : "DG Khan",
}
literal.email = "Haider8302@gmail.com"
console.log(literal); */

/* let obj = {
  "*" : "hoiewosp",
  "name" : "Haider",
  age : 19,
  
}

console.log(obj["*"]);
// deleting property
console.log(delete obj["*"]);

// Accessing and updating properties
city : "DG Khan"
console.log(obj);
console.log(obj.city); */

// this keyword in Object
/*let obj = {
  name : "Haider",
  greet : function () {
    console.log(`Hello i am ${this.name}`);
  }
}
obj.greet(); */

/* let obj = {
  name : "Haider",
}
obj.greet = function (){
  console.log(this);
}
obj.greet();

// console.log(this); */

/*        ********** Object Methods ***********       */

/* let obj = {
  name : "Haider",
  age : 20,
  city : "Islamabad",
} */

// keys(obj)
/*let keys = Object.keys(obj);
console.log(keys); */

// values(obj)
/*let values = Object.values(obj);
console.log(values); */

// Object is iteratable we can iterate it with the key not with values so we use only for in loop and can not user for of loop
/*for(let test in obj) {
  // console.log(test);
  console.log(obj[test]);
} */

// entries(obj)
/*let entries = Object.entries(obj);
console.log(entries); */

// assign(target,source)

/* let obj2 = {...obj}
console.log(obj2) */

/*let obj2 = { }
Object.assign(obj2,obj);
console.log(obj2); */


/*let obj = {
  name : "Haider",
  age : 20,
} */
// freeze(obj)
/*Object.freeze(obj);
obj.city = "DI Khan";
delete obj.age;
obj.age = 25;
console.log(obj); */

// seal(obj)
/*Object.seal(obj);
obj.email = "haider@gmail.com";
delete obj.age;
obj.name = "Haider Ali";
console.log(obj); */

// objName.hasOnProperty(key)

/*console.log(obj.hasOwnProperty("name"));
console.log(obj.hasOwnProperty("nam"));
console.log(obj.hasOwnProperty("age")); */

/*         ******** destructuring ********          */
let obj = {
  name : "Haider",
  city : "DI Khan",
  age : 20,
}

let {name, age, city} = obj;
console.log(name,age,city);

const colors = ['red','green','blue'];
const [firt,second,third] = colors;
console.log(firt,second,third);