// 1. Calculate sum of first 'n' numbers.
/*let n = Number(prompt("Enter a number"));
let sum = 0;
for(let i = 1; i <= n; i++) {
  sum += i;
  console.log(sum);
}
console.log("Sum = " , sum); */

// 2. Calculate the sum of numbers from 'm' to 'n'.

/*let m = Number(prompt("Enter number m"));
let n = Number(prompt("Enter number n"));
let sum = 0;
for(let i = m; i <= n; i++) {
  sum += i;
  console.log(sum);
}
console("Sum = ", sum); */

// 3. Print all odd numbers from 0 to 'n'.
/*let n = Number(prompt("Enter number"));
for(let i = 0; i <= n; i++) {
  if(i % 2 !==0) {
    console.log(i);
  }
} */

// 4. Create a "Number Knock" game.
/*let computerNumber = 6;
let guess = null;

while (guess !== computerNumber) {
  guess = Number(prompt("Enter correct number : "));
  if (isNaN(guess)) {
    alert("Number is invalid, please try again!");
  } else if (guess < computerNumber) {
    alert("Number is low!, please try again");
  } else if (guess > computerNumber) {
    alert("Number is high, please try again");
  } else {
    alert("Congratulation! .. Your guess is correct!");
  }
}
 */
// 5. Simple Password Checker
/*let password = "alpha";
let noOfAttempt = 0;
let userPassword = null;

while(password !== userPassword && noOfAttempt < 3) {
  userPassword = prompt("Enter password : ");
  noOfAttempt++;

  if(userPassword === password) {
    alert("Conguratulations your password matched!");
  } else if (noOfAttempt >= 3) {
    alert("Your attemp is over, sorry");
  } else {
    alert("Your password is incorrect, please try again");
  }
} */

// 6. Create to program to find the factorial of 'n'.
/*let n = 5;
let fact = 1;
for(let i = 1; i <=n; i++) {
  fact *= i;
}
console.log(fact); */

// P. Print the following pattern
//    1
//    1 2
//    1 2 3
//    1 2 3 4
//    1 2 3 4 5

/*let n = 5;
for(let i = 1; i <= 5; i++) {
  let str = "";
  for(let j = 1; j <= i; j++) {
    str = str + j + " ";
  }
  console.log(str);
} */

// 7. Text-Based Adventure Game
let playAgain = `yes`;
while (playAgain === `yes`) {
  alert("You wake up in the dark forest!");
  let userChoice = prompt("Do you want to go to left or right?");
  if (userChoice === `left`) {
    alert("You see something shiny in the mud!");
    userChoice = prompt("Do you pick it up? (yes or not) ");
    if (userChoice === `yes`) {
      alert("It is a magical stone! you are teleported to safety, you win!");
    } else if (userChoice !== `yes` && userChoice !== `no`) {
      alert("Invalid choice");
    } else {
      alert("You dead!");
    }
  } else {
    alert("You find a cave!");
    userChoice = prompt("Do you enter the cave? (yes or no) ");
    if (userChoice === `yes`) {
      alert("you barely escape!");
    } else if (userChoice !== `yes` && userChoice !== `no`) {
      alert("Invalid choice");
    } else {
      alert("Your peaceful night under the stars! you wind");
    }
  }
  userChoice = prompt("Do you want to play again? (yes or no)");
  if(userChoice === `no`) {
    playAgain = `no`;
    alert("Thanks for playing!");
  }
}
