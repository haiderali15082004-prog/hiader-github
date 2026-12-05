
// Print all even number from 0 to 100
for(let i = 0; i <= 100; i++) {
  if(i % 2 === 0) {
    console.log(i);
  }
}

// Calculate how many vowels and consonents are in given string using for of loop

let str = "hello ";
let vowelCount = 0, consonentCount = 0;

for(let ch of str) {
  if(ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u" || ch === "A" || ch === "E" || ch === "I" || ch === "O" || ch === "U" ) {
    vowelCount++;
  }else if (ch === " ") {
    console.log("space not counted")
  } else {
    consonentCount++;
  }
}
console.log("Vowel count : ", vowelCount);
console.log("Consonet count : " , consonentCount);