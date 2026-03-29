// 1. Number Analyzer

let number = 5; // you can change this value

console.log("Entered Number:", number);


// 2. Check Even or Odd

if (number % 2 === 0) {
  console.log(number + " is Even");
} else {
  console.log(number + " is Odd");
}


// 3. Print numbers from 1 to that number

console.log("Numbers from 1 to", number);

for (let i = 1; i <= number; i++) {
  console.log(i);
}


// 4. Square Function

function square(n) {
  return n * n;
}

console.log("Square of", number, "is:", square(number));