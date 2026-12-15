// 4.12. Exercise: FizzBuzz

// Divisible by 3 -> Fizz
// Divisible by 5 -> Buzz
// Divisible by 3 and 5 -> FizzBuzz
// Not divisible by 3 or 5 -> input
// Input is not a number -> 'Not a number'

function fizzBuzz(input) {
  if (typeof input !== "number") {
    return NaN;
  }
  if (input % 3 === 0) {
    if (input % 5 === 0) {
      return "FizzBuzz";
    } else return "Fizz";
  } else if (input % 5 === 0) {
    return "Buzz";
  } else return input;
}

const output = fizzBuzz(7);
console.log(output);
