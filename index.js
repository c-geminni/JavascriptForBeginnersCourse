// let interestRate = 0.3;
// interestRate = 1;

// let isApproved = true; // Boolean Literal
// let firstName = undefined; // Undefined
// let selectedColor = null; // Null

// let person = {
//   name: "Mosh",
//   age: "30",
// };

// Dot Notation
// person.name = "John";

// Bracket Notation
// let selection = "name";
// person[selection] = "Mary";

// console.log(person.name);

// let selectedColors = ["red", "blue"];
// selectedColors[2] = "1";
// console.log(selectedColors.length);

// Performing a task
// function greet(name, lastName) {
//   console.log("Hello " + name + " " + lastName);
// }

// greet("John", "Smith");
// greet("Mary");

// Calculating a value
// function square(number) {
//   return number * number;
// }

// console.log(square(2));

// Section 3

// let x = 10;
// let y = 3;

// console.log(x + y);
// console.log(x - y);
// console.log(x * y);
// console.log(x / y);
// console.log(x % y); // Remainder of division
// console.log(x ** y); // Exponentiation (x^y)

// Increment (++)
// console.log("x: " + x); // If x=10, console yields 10
// console.log("++x: " + ++x); // The value of x will be incremented by 1 first, THEN we see it on the console. So if x was 10, it is now 11, and we see 11 on the console.
// console.log("x: " + x); // x was incremented to 11
// console.log("x++: " + x++); // We will see x on the console first, THEN x will be incremented by 1. So we see 11 on the console, but THEN x is incremented to 12
// console.log("x: " + x); // console now yields 12

// Decrement (--)
// x = 10;
// console.log(--x); // Works the same as increment, but with subtraction

// Comparison
// x = 1;
// console.log(x > 0);

// Strict equality operator
// console.log(1 === 1); // true
// console.log("1" === 1); // false because the types do not match
// typeof 1
// "number"
// typeof "1"
// "string"

// Loose equality operator
// console.log(1 == 1); // true
// console.log("1" == 1); // true. This operator looks at the value on the left side. It finds a string. It automatically converts the value on the right side to a string. Now, the values are the same and we get true.
// console.log(true == 1); // Same thing, converts the value on the right to a boolean, so true
// If the types don't match, it'll convert the right type into the left type, then check if the values are equal
// Most of the time, you should use ===

// If a customer has more than 100 points, they are a 'gold' customer.
// Otherwise, they are a 'silver' customer.

// let points = 90;
// let type = points > 100 ? "gold" : "silver";
// console.log(type);

// Logical AND (&&) returns TRUE if both operands are TRUE
// Building an app for approving loans if the applicant has good credit and high income

// let highIncome = true;
// let goodCreditScore = true;
// let eligibleForLoan = highIncome && goodCreditScore;

// console.log(eligibleForLoan);

// Logical OR (||) returns TRUE if one operand or both is TRUE

// eligibleForLoan = highIncome || goodCreditScore;
// console.log(eligibleForLoan);

// NOT (!)

// let applicationRefused = !eligibleForLoan;
// console.log("Eligible for loan? " + eligibleForLoan);
// console.log("Application refused? " + applicationRefused);

// Logical operators with non-booleans
// Kind of a shorthand for if/then statements

// let userColor = "red";
// let defaultColor = "blue";
// let currentColor = userColor || defaultColor; // If we have a value for userColor, use that. Otherwise, default.

// console.log(currentColor);

// userColor = undefined;
// currentColor = userColor || defaultColor;
// console.log(currentColor); // Here we have no value for userColor, so it defaults to blue

// Operator Precedence

// x = 2 + 3 * 4;
// console.log(x);

// x = (2 + 3) * 4;
// console.log(x);

// Quiz

// x = 10;
// y = x > 5 && x < 15;

// (x > 5) is true
// (x < 15) is true
// It's a logical AND so both have to be true
// y = true

x = 5;
x += 3;

// Increment operator `+=` adds 3 to x. So x = 8

// x = 10;
// y = x++;
// console.log(y);

// Doing this increments the value of x by 1. So y = 11. But we would have seen 10 on the console.
// WAIT NO the quiz says that's not right. Why?
// Maybe it's because y is the value of x, but then x is incremented?

// x = 1;
// y = x !== 2;

// The expression `x !== 2` is a boolean.
// Checks if x is NOT equal to 2
// That's true, x is not equal to 2, it's equal to 1
// So y = true

// 3.12. Exercise

// let a = "red";
// let b = "blue";

// console.log(a);
// console.log(b);

// Goal: Swap the values that a reads blue and b reads red

// Way 1
// a = "blue";
// b = "red";

// Way 2
// let c = undefined;
// c = a;
// a = b;
// b = c;

// console.log(a);
// console.log(b);

// Way from the course = Way 2! But you don't need the undefined part.
// Could have just done: `let c = a;`

// 4.1. If... Else

// let hour = 10;

// if (hour >= 6 && hour < 12) {
//   console.log("Good morning!");
// } else if (hour >= 12 && hour < 18) {
//   console.log("Good afternoon!");
// } else console.log("Good evening!");

// 4.2. Switch... Case

// Role of the current user
// let role = "guest";

// switch (role) {
//   case "guest":
//     console.log("Guest User");
//     break;

//   case "moderator":
//     console.log("Moderator User");
//     break;

//   default:
//     console.log("Unknown Role");
// }

// 4.3. For loops

// Odd numbers between 1-5
// for (let i = 1; i <= 5; i++) {
//   if (i % 2 !== 0) console.log(i);
// }

// Same thing but going backwards
// for (let i = 5; i >= 1; i--) {
//   if (i % 2 !== 0) console.log(i);
// }

// 4.4. While loops

// let i = 0;
// while (i <= 5) {
//   if (i % 2 !== 0) console.log(i);
//   i++;
// }

// 4.5. Do-While loops

// let i = 9;
// do {
//   if (i % 2 !== 0) console.log(i);
//   i++;
// } while (i <= 5);

// 4.7. For-In loops

// const person2 = {
//   name: "Mosh",
//   age: 30,
// };

// for (let key in person2) console.log(key + ": " + person[key]);

// const colors = ["red", "green", "blue"];

// for (let index in colors) console.log(index + ": " + colors[index]);

// 4.8. For-Of loops

// for (let color of colors) console.log(color);

// 4.9. Break and Continue

// let i = 0;
// while (i <= 10) {
//   // if (i === 5) break;
//   if (i % 2 === 0) {
//     i++;
//     continue;
//   }

//   console.log(i);
//   i++;
// }

// 4.10. Exercise: Write a function that takes two numbers and returns the maximum of the two.

// My attempt:

// function max(a, b) {
//   if (a > b) console.log(a);
//   else if (b > a) console.log(b);
//   else console.log("a and b are equal");
// }

// max(5, 10);
// max(16, 4);
// max(3, 3);

// Instructor's first version:

// let number = max(3, 3);
// console.log(number);

// function max(a, b) {
//   if (a > b) return a;
//   else return b;
// }

// Instructor's cleanup: Don't need "else".
// If a is NOT greater than b, the if statement will never execute,
// so you don't need "else".

// let number = max(3, 3);
// console.log(number);

// function max(a, b) {
//   if (a > b) return a;
//   return b;
// }

// Instructor's cleanup: conditional operator `?`.
// If the condition in (parentheses) evaluates to true, we use the first value.
// Otherwise, we use the second value.
// In this code, the condition to evaluate is (a > b)

// let number = max(3, 3);
// console.log(number);

// function max(a, b) {
//   return a > b ? a : b;
// }

// 4.11. Exercise

// Implement this function:

// function isLandscape(width, height) {
//   return width > height;
// }

// let paper = isLandscape(5, 10);
// console.log(paper);

// 4.12. Exercise: FizzBuzz

// Divisible by 3 -> Fizz
// Divisible by 5 -> Buzz
// Divisible by 3 and 5 -> FizzBuzz
// Not divisible by 3 or 5 -> input
// Input is not a number -> 'Not a number'

// function fizzBuzz(input) {
//   if (typeof input !== "number") {
//     return "Not a number";
//   }
//   if (input % 3 === 0) {
//     if (input % 5 === 0) {
//       return "FizzBuzz";
//     } else return "Fizz";
//   } else if (input % 5 === 0) {
//     return "Buzz";
//   } else return input;
// }

function fizzBuzz(input) {
  if (typeof input !== "number") {
    return NaN;
  }
  if (input % 3 === 0 && input % 5 === 0) {
    return "FizzBuzz";
  } else if (input % 5 === 0) {
    return "Buzz";
  } else if (input % 3 === 0) {
    return "Fizz";
  }

  return input;
}

const output = fizzBuzz("boo");
console.log(output);
