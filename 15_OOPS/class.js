/*class Car {
  constructor(name, age, mileage) {
    this.name = name;
    this.age = age;
    this.mileage = mileage;
  }
  start() {
    console.log(`${this.name} is starting...`);
  }
  stop() {
    console.log(`${this.name} is stopping...`);
  }
}

let bmw = new Car("BMW","Dark Blue",45);
let toyota = new Car("Toyota","Silver Blue",24);
let bugati = new Car("Bugati","Brown",5);
bugati.start();
console.log(bmw);
console.log(toyota);
console.log(bugati); */

const { version } = require("react");

// **************** Abstraction *****************
/*class Car {
  #fuel = 100; // private

  #burnFuel() {  // hidden internal methods
    this.#fuel -= 10;
  }

  start() {
    this.#burnFuel();
    console.log("Car is starting...");
  }
}

let buggati = new Car();
buggati.start(); // only interact with start()
// buggati.fuel = 200; // not acessible
// buggati.burnFuel(); // not acessible
console.log(buggati); */


/*class BankAccount {
  #balance = 200;
  constructor(holderName, balance = 100) {
    this.holderName = holderName;
    this.#balance = balance;
  }
  deposit(balance) {
    this.#balance += balance;
  }

  set setter(balance) {
    if(isNaN(balance)) {
      console.error("Invalide balance");
      return;
    }
    console.log("Balance set successfully...");
    this.#balance = balance;
  }

  get getter() {
    console.log("Balance get successfully...");
    return this.#balance;
  }
}

let haiderAccount = new BankAccount("Haider", 500);
/*haiderAccount.deposit(500);
// haiderAccount.#balance = 5000;
haiderAccount.balance = "lajdlslieo";
console.log(haiderAccount);

// haiderAccount.setBalance(100000);
haiderAccount.setBalance("haider ali");
console.log(haiderAccount); */

// haiderAccount.setter = 999;
// console.log(haiderAccount.getter); 


// ******************** Encapsulation *************************
/*class Account {
  #balance = 0;
  constructor(balance) {
    this.#balance = balance;
  }
  #privateDetails() {
    console.log("My private details");
  }
  getBalance() {
    this.#privateDetails();
    console.log(this.#balance);
  }
  setBalance(balance) {
    this.#balance = balance;
  }
}
let A1 = new Account(400);
console.log(A1);
// A1.#balance = 99; // Not accessible
A1.setBalance(5000); // Accessible
console.log(A1);
// A1.#privateDetails(); // Not accessible
A1.getBalance(); // Accessible
console.log(A1); */

/*class Account {
  #balance = 0;
  constructor(balance) {
    this.#balance = balance;
  }
  get balance() {
    console.log(this.#balance);
  }
  set balance(balance) {
    if(isNaN(balance)) {
      console.log("Please enter a valid number");
    } else {
      this.#balance = balance;
    }
  }
}

let A1 = new Account(0);
A1.balance = '55';
A1.balance; */


// ***************** Inheritance ****************
/*class Car {
  constructor(brand, color) {
    this.brand = brand;
    this.color = color;
  }

  start() {
    console.log(`${this.brand} is starting...`);
  }
  stop() {
    console.log(`${this.brand} is stopping...`);
  }
}

class ElectricCar extends Car {

  constructor(brand,color,battery) {
    super(brand,color);
    this.battery = battery;
  }
  charging() {
    console.log(`${this.brand} is charging...`);
  }
}

let buggati = new ElectricCar("buggati","black");
console.log(buggati);
buggati.start();
buggati.stop();
buggati.charging();

console.log(buggati);

let car = new Car("Tesla","brown");
console.log(car); */

// ****************** Polymorphism *****************
/*class MediaPlayer {
  play() {
    console.log("Playing media...");
  }
}

class Music extends MediaPlayer {
  play() {
    console.log("Playing music...");
  }
}

class Video extends MediaPlayer {
  play() {
    console.log('Playing video...');
  }
}

let o1 = new Music();
o1.play();
let o2 = new Video();
o2.play();
let o3 = new MediaPlayer();
o3.play(); */

// ******************* Singleton Object *****************
// Example 1: Object Literal(Most Basic Singleton)
/*const config = {
  appName : "School4U",
  version : "1.0.0",
  showInfo() {
    console.log(`${this.appName} - v${this.version}`);
  }
};
config.showInfo() */

// Example 2 : Singleton Using Function(Closure)
/*const AppSettings = (function () {
  let instance;
  function createInstance() {
    return {
      darkMode : false,
      language : "en",
    };
  }
  return {
    getInstance : function() {
      if(instance) {
        instance = createInstance();
      } 
      return instance;
    }
  };
})();
const s1 = AppSettings.getInstance();
const s2 = AppSettings.getInstance();
console.log(s1 === s2); */

// Example 3: Singleton with Class (ES6 Style)
/*class Logger {
  constructor(name) {
    if(Logger.instance) {
      return Logger.instance;
    }
    this.name = name;
    Logger.instance = this;
  }
  log(greetType) {
    console.log(`${greetType}${this.name}`);
  }
}
const l1 = new Logger("Haider");
const l2 = new Logger("Ali");
l1.log("Hello");
l2.log("Bye");
console.log(l1 === l2); */