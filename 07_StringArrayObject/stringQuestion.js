// 1.Create a program to take full name from user and generate a username start with @, followed by their full name and ends with underscore followed by the length of full name.

/*let fullName = prompt("Enter your name");
// let userName = "@" + (fullName.trim().replaceAll(" ", "")) + "_" + fullName.length;
let userName = `@${fullName.trim().replaceAll(" ","")}_${fullName.length}`;
console.log(userName); */

// 2.Take a string and a character from the user and:
  // a) count how many times that character appears in the string.
  // b) Case-Insensitive Version.
  // c) Find All Occurence positions

  /*let string = prompt("Enter the String");
  let character = prompt("Enter the character");
  let count = 0;
  /*for(let str of string) {
    if(str.toLocaleLowerCase() === character.toLocaleLowerCase()) {
      count++;
    }
  }
  console.log(count); */
  /*for(let index in string) {
    if(string[index].toLowerCase() === character.toLocaleLowerCase()) {
      console.log("Occurence position = ", index);
      count++;
    }
  }
  console.log("Count = ", count); */
  
// 3. Count the words present in a given string.  
let str = "Hello i am a boy";
console.log(str.split(" ").length);