https://www.udemy.com/course/javascript-basics-for-beginners/learn/lecture/10687994#overview

## 1.3. Setting up the development

VSCode and Node.js

Open a file `index.html`
Type `!` and then press tab to get a basic template

Download the Live Server extension within VS Code, restart, then open `index.html` with Live Server (right click)
This opens the default browser and points it to the serving address

When you edit your page, it updates automatically with Live Server

## 1.4. JS in browsers

Need the `<script>` element. Recommended to do it at the end of the `<body>` section

If it's in the `<head>` section, your browser might get busy parsing and executing your code and won't be able to render properly, UX nightmare
Also, the script usually needs to talk to the elements on the webpage

`console.log("Hello World");` is a **statement**: a piece of code that expresses an action to be carried out

- In this case, we want to log a message on the console
- All statements are terminated with `;`
- Comment with `//` - Comments should explain WHYs and HOWs, not WHATs ("what" should be obvious in the code)

Console tab: Right click, or Alt-Ctrl-I to see the console

> Note: Alt-Ctrl-I doesn't work for me. But Right-Click + Inspect does work.

## 1.5. Separation of Concerns

We don't want to have ALL our code inline. We want to separate the JS code from the HTML code

- HTML: About content
- JS: About behavior

Open a new file `index.js` and put all your JS code from `index.html` into `index.js`

Now we connect the two files: `<script src="index.js"></script>`

## 1.6. JS in Node

Let's run the same code in Node. In the terminal, with working directory = JavascriptForBeginnersCourse:

```
> node index.js
> Hello World
```

## 2.1. Variables

**Variables** store data temporarily in the computer's memory. Variables have names.

```
let name = 'Mosh';
console.log(name)
```

"Mosh" appears on the console
Rules for naming variables:

- Cannot be a reserved keyword. **let, if, else, var** etc. are some of them. If you try to use one of them, you'll get an error.
- Should be meaningful names that give you a clue about the purpose of the variable, what data you're storing.
- Cannot start with a number. But you wouldn't want to do that anyway, because it's meaningless.
- Cannot contain a space or hyphen.
- Names are case sensitive.
- If you want to declare multiple variables, you can do this in two ways:

(You can choose to leave a variable undefined if you want)

```
let firstName, lastName;
let firstName = "Mosh", lastName;
let firstName = "Mosh", lastName="Hamedani";
```

OR

```
let firstName="Mosh";
let lastName="Hamedani";
```

## 2.2. Constants

You can reset the value of a variable:

```
let interestRate = 0.3;
interestRate = 1;
```

But sometimes you don't want to do that. In those situations, don't use a variable, use a **constant**. The value of a constant cannot change. This logs an error on the console:

```
const interestRate = 0.3;
interestRate = 1;

console.log(interestRate);
```

If you don't need to reassign the value, use a constant. If you do, use let.

## 2.3. Primitive Types

What kinds of values can you assign to a variable? Two categories:

- Primitives/Value Types
- Reference Types

Within Primitives:

- Strings
- Numbers
- Booleans
- Undefined
- Null

```
let name = 'Mosh'; // String Literal
let age = 30; // Number Literal
let isApproved = true; // Boolean Literal
let firstName; // Undefined
let selectedColor = null; // Null
```

Null clears the value of a variable. Ex:

- User has no selection: it's null
- User makes a preference: reset it to red
- User removes their preference: reset to null

## 2.4. Dynamic Typing

Javascript is a **dynamic language**.

- Static languages: type of variable is set and it cannot be changed in the future
- Dynamic languages: type of variable can be changed at runtime

So we can reset "name" to a different variable type

In the Console, you can see what type the variable is, ex: `typeof name`
If you reassign the variable to a different type, the type updates in the Console

Note: All numbers are just "number". There isn't integers vs. floating point numbers.

"Undefined": typeof AND its value are both undefined. It's both a type and a value.

## 2.5. Objects (Reference Types)

Reference Types:

- Objects
- Arrays
- Functions

**Objects** are like an object in real life. It has properties.

When we're dealing with multiple related variable, we can put them in an object. So instead of declaring two different variables, we can declare a person object: `let person = {};` (this is an **Object Literal**)

Add one or more key value pairs

```
let person = {
    name: 'Mosh',
    age: '30'
};
```

What if we wanted to change the name of the person? Two ways:

- Dot Notation

```
// Dot Notation
person.name = "John";

console.log(person.name);
```

- Bracket Notation

```
// Bracket Notation
person["name"] = "Mary";

console.log(person.name);
```

Which approach is better? Default to Dot notation, it's more concise. Bracket notation can be used when you don't know the name of the target property until runtime:

```
// Bracket Notation
let selection = 'name';
person[selection] = "Mary";
```

## 2.6. Arrays

List of objects (ex: list of products in a shopping card)

Initialize an empty array with:

```
let selectedColors = [];
```

And a non-empty array:

```
let selectedColors = ["red", "blue"];
console.log(selectedColors);
```

Each element has an index that determines its position in the array (starts with 0)

To access an element in an array, you use the index. Example:

```
let selectedColors = ["red", "blue"];
console.log(selectedColors[0]);
```

Arrays (length and types of objects) are dynamic, they can change. You can add another element to an array on another line:

```
let selectedColors = ["red", "blue"];
selectedColors[2] = "green";
console.log(selectedColors);
```

You can also store different types in an array:

```
let selectedColors = ["red", "blue"];
selectedColors[2] = "1";
console.log(selectedColors);
```

You can use `typeof` on the console to view the type:

`typeof selectedColors` yields "object": The type of this array is an object

You can use the dot notation to view properties:
`console.log(selectedColors.length);` returns the number of elements in an array

## 2.7. Functions

We're going to declare a new function, greet. You have to use parentheses to declare a function, then curly braces. Inside the curly braces is the body of the function:

```
function greet() {
  console.log('Hello World');
}
```

You do NOT need the semicolon at the end of the curly bracket `}` of the function, because we aren't declaring it like a variable

Call the function like this: `greet();`

How to make this more interesting? Functions have **inputs** that change how it works. Ex: Display the name of the person, the "name" aspect is only meaningful/accessible inside this function. It's an **input** to the function. Its value John is an **argument** to the greet function, and name is a **parameter** of the greet function.

```
function greet(name) {
  console.log("Hello " + name);
}

greet("John");
```

You can repeat it to put two different names on the console:

```
greet("John");
greet("Mary");
```

A function can have multiple **parameters**, comma-separated. What happens if you call two parameters but only one argument?

```
function greet(name, lastName) {
  console.log("Hello " + name + " " + lastName);
}

greet("John");
greet("Mary");
```

The console message is _undefined_ for `lastName`.

How to pass two arguments:

```
function greet(name, lastName) {
  console.log("Hello " + name + " " + lastName);
}

greet("John", "Smith");
```

## 2.8. Types of Functions

All these concatenations are ugly. How to make it cleaner? Lol we'll do that later actually.

The greet() function is Performing a task. Let's do a function that calculates a value.

```
// Calculating a value
function square(number) {
  return number * number;
}

square(2);
```

We can use the value to initialize a variable:

```
// Calculating a value
function square(number) {
  return number * number;
}

let number = square(2);
console.log(number);
```

But we don't really need to declare a variable `number` if all we want to do is declare the square of 2 on the console. How to get around it?

`console.log(square(2));` --> we still get 4

In that statement `console.log(square(2));`, we have two function calls: `console.log()` and `square()`.

A **function** is a set of statements that either performs a task or calculates a value.

## 3.1. (16) Javascript Operators

Operators, variables, and constants together create expressions. With these expressions, we can create logic and algorithms

Types of operators:

- Arithmetic
- Assignment
- Comparison
- Logical
- Bitwise

## 3.2. (17) Arithmetic Operators

```
let x = 10;
let y = 3;

console.log(x + y);
console.log(x - y);
console.log(x * y);
console.log(x / y);
console.log(x % y); // Remainder of division
console.log(x ** y); // Exponentiation (x^y)
```

`x + y` (etc.) is an **expression**

CTRL + `/` allows you to quickly commented out lots of lines of code (selection)

**Increment** operator: `++`; behavior changes based on where the `++` is:

```
// Increment (++)
console.log("x: " + x); // If x=10, console yields 10
console.log("++x: " + ++x); // The value of x will be incremented by 1 first, THEN we see it on the console. So if x was 10, it is now 11, and we see 11 on the console.
console.log("x: " + x); // x was incremented to 11
console.log("x++: " + x++); // We will see x on the console first, THEN x will be incremented by 1. So we see 11 on the console, but THEN x is incremented to 12
console.log("x: " + x); // console now yields 12
```

**Decrement** operator: `--`:

```
x = 10;
console.log(--x); // Works the same as increment, but with subtraction
```

## 3.3. (18) Assignment Operators

`let x = 10;` is an assignment operator

Increment is also an assignment operator. It's equivalent of `x = x + 1`

What if we wanted to add 5 to x? Increment operator will not work. We can use the addition assignment operator: `x += 5;`

Multiplication assignment operator: `x *= 3;`

All of the stuff we just learned about have this combo with the assignment operator

## 3.4. (19) Comparison Operators

```
x = 1;
console.log(x > 0);
```

Result is a **boolean**

Relational operators:

- `x > 0;`
- `x >= 1;`
- `x <= 1;`
- `x < 1;`

Equality operators:

- `x === 1;` (Check if x = 1. Triple `=`)
- `x !== 1;` (Check if x is NOT = 1)

## 3.5. (20) Equality Operators

Technically we also have `==` in addition to `===`. What's the difference?

- `===`: Strict equality operator
  - Ensures both the values on both sides have the same type and the same value.
  - Type and value are equal
- `==`: Loose equality operator
  - Types might not match

```
// Strict equality operator
console.log(1 === 1); // true
console.log("1" === 1); // false because the types do not match
// typeof 1
// "number"
// typeof "1"
// "string"

// Loose equality operator
console.log(1 == 1); // true
console.log("1" == 1); // true. This operator looks at the value on the left side. It finds a string. It automatically converts the value on the right side to a string. Now, the values are the same and we get true.
console.log(true == 1); // Same thing, converts the value on the right to a boolean, so true
// If the types don't match, it'll convert the right type into the left type, then check if the values are equal
// Most of the time, you should use ===
```

## 3.6. (21) Ternary (Conditional) Operators

```
// If a customer has more than 100 points, they are a 'gold' customer.
// Otherwise, they are a 'silver' customer.

let points = 110;
let type = points > 100 ? "gold" : "silver";
```

`let type = points > 100;` on its own would be a boolean
`let type = points > 100 ? "gold" : "silver";`: If `points > 100` = true, set type to gold. Otherwise, set type to silver.

## 3.7. (22) Logical Operators with Booleans

To make decisions based on multiple conditions

```
// Logical AND (&&) returns TRUE if both operands are TRUE
// Building an app for approving loans if the applicant has good credit and high income

let highIncome = true;
let goodCreditScore = true;
let eligibleForLoan = highIncome && goodCreditScore;

console.log(eligibleForLoan);

// Logical OR (||) returns TRUE if one operand or both is TRUE

eligibleForLoan = highIncome || goodCreditScore;
console.log(eligibleForLoan);

// NOT (!)

let applicationRefused = !eligibleForLoan;
console.log("Eligible for loan? " + eligibleForLoan);
console.log("Application refused? " + applicationRefused);
```

## 3.8. (23) Logical Operators with Non-Booleans

`false || true` is true
`false || "Mosh"` yields "Mosh"
`false || 1` yields 1

The value of an expression is not necessarily true or false

When Javascript tries to evaluate an expression, it looks at each operand.
If an operand is not a boolean, it tries to interpret it as truthy or falsy (NOT a boolean)

Falsy values:

- undefined
- null
- 0
- false
- ''
- NaN // Not a number

Anything that is not falsy is truthy

So back to the examples, `false || "Mosh"`, the second operand is a string with 4 characters. It's truthy.

- Looks at the first operand. It's false
- Search continues, hoping that the other operand is true or truthy
- With the logical OR, as long as one of the operand is TRUE, the string will be TRUE
- Because the second operand is truthy, it returns the value of the second operand

How about this?

`false || 1 || 2` yields 1

- As soon as we find an operand that is truthy, it is returned. It does not keep looking. This is called **short-circuiting**.

Real world example of when to use this:

```
// Logical operators with non-booleans
// Kind of a shorthand for if/then statements

let userColor = "red";
let defaultColor = "blue";
let currentColor = userColor || defaultColor; // If we have a value for userColor, use that. Otherwise, default.

console.log(currentColor);

userColor = undefined;
currentColor = userColor || defaultColor;
console.log(currentColor); // Here we have no value for userColor, so it defaults to blue
```

## 3.9. (24) Bitwise Operators

Skipping this

## 3.10. (25) Operator Precedence

Just like regular math

## 3.11. (26) Quiz

```
// Quiz

x = 10;
y = x > 5 && x < 15;

// (x > 5) is true
// (x < 15) is true
// It's a logical AND so both have to be true
// y = true

x = 5;
x += 3;

// Increment operator `+=` adds 3 to x. So x = 8

x = 10;
y = x++;
console.log(y);

// Doing this increments the value of x by 1. So y = 11. But we would have seen 10 on the console.
// WAIT NO the quiz says that's not right. Why?
// Maybe it's because y is the value of x, but then x is incremented?

x = 1;
y = x !== 2;

// The expression `x !== 2` is a boolean.
// Checks if x is NOT equal to 2
// That's true, x is not equal to 2, it's equal to 1
// So y = true
```

## 3.12. (27) Exercise: Swapping Variables

```
let a = "red";
let b = "blue";

console.log(a);
console.log(b);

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
```

## 4.1. (28) If... ELse

```
if (condition) {
  statement
}
else if (anotherCondition) {
  statement
}
else if (yetAnotherCondition) {
  statement
}
else
  statement
```

Actually you don't need the curly brackets unless you have a code block (multiple statements)

```
let hour = 10;

if (hour >= 6 && hour < 12)
  console.log("Good morning!");
else if (hour >= 12 && hour < 18)
  console.log("Good afternoon!");
else console.log("Good evening!");
```

## 4.2. (29) Switch... Case

**Switch & Case** allows you to compare the value of a variable against a bunch of other values.
It's basically a simpler way of checking variable values than using if... else (but you could use if... else as well)

You need to add `break;` after each non-default case to break you out of that case

```
let role = "guest";

switch (role) {
  case "guest":
    console.log("Guest User");
    break;

  case "moderator":
    console.log("Moderator User");
    break;

  default:
    console.log("Unknown Role");
}
```

Switch and case is a little outdated though, and you need to add the `break;` statement everywhere so it's a little less clean

## 4.3. (30) For

**For loops** are good for repeating an action

```
for (initialExpression; condition; incrementExpression) {
  statement
}
```

Example:

```
for (let i = 0; i < 5; i++) console.log("Hello World", i);
```

Executes as long as the condition is true

Display odd numbers between 1-5 with an if statement

## 4.4. (31) While

In **For loops**, the loop variable is part of the loop itself.
In **While loops**, you have to declare the variable externally.

You can have something like this:

```
for (let i = 1; i <= 5; i++) {
  if (i % 2 !== 0) console.log(i);
}

let i = 0;
```

...because the _i_ in the for loop is only active during the for loop. The two variables are different even though they're named the same.

```
let i = 0;
while (i <= 5) {
  if (i % 2 !== 0) console.log(i);
  i++;
}
```

Condition `while(condition)` is evaluated. If it's true, the statement executes. If not, the while loop terminates.

## 4.5. (32) Do-While

Declare variable externally

```
let i = 0;
do {
  if (i % 2 !== 0) console.log(i);
  i++;
} while (i <= 5);
```

Difference between **While loops** and **Do-while loops**: Do-while loops always execute at least once, even if the condition evaluates to false, because the condition is evaluated at the end. In **While loops**, the condition is always evaluated at the beginning

Most of the time you'll use a For loop or a While loop

## 4.6. (33) Infinite Loops

...will crash your browser or computer.

Example: forgetting to increment _i_

It's possible to create an infinite for loop, ex. if your condition is `i > 0`, or you forget to increment _i_

## 4.7. (34) For... In

Used to iterate over the properties of an object

```
const person2 = {
  name: "Mosh",
  age: 30,
};

for (let key in person2) console.log(key);
```

This lists out each of the properties inside _person2_ (so: name, age)

But what if you wanted to list out the VALUE? This is **Dot notation** and **Bracket notation** again

We use **Bracket notation** when we don't know ahead of time which property we want to access. We can't do `console.log(key, person.key);` because there is no property called "key". But instead we can do `console.log(key, person[key]);` to iterate over all the keys within _person2_.

```
for (let key in person2) console.log(key, person[key]);
```

Can also iterate over an array

```
const colors = ["red", "green", "blue"];

for (let index in colors) console.log(index + ": " + colors[index]);
```

But **For... of** loops are better than that

## 4.8. (35) For... Of

To iterate over arrays. It's much simpler to print the value of an array without having to go through the index.

```
for (let color of colors) console.log(color);
```

## 4.9. (36) Break and Continue

Changes how the loops behave.

Breaks out of the loop when _i_ is 5:

```
let i = 0;
while (i <= 10) {
  if (i === 5) break;

  console.log(i);
  i++;
}
```

When Javascript sees `continue`, it jumps to beginning of the loop and continues execution of the next iteration. This code prints only odd numbers:

```
let i = 0;
while (i <= 10) {
  if (i % 2 === 0) {
    i++;
    continue;
  }

  console.log(i);
  i++;
}
```

## 4.10. (37) Exercise

Write a function that takes two numbers and returns the maximum of the two.

My attempt:

```
function max(a, b) {
  if (a > b) console.log(a);
  else if (b > a) console.log(b);
  else console.log("a and b are equal");
}

max(5, 10);
max(16, 4);
max(3, 3);
```

Instructor's first version:

- Use `return`

```
let number = max(3, 3);
console.log(number);

function max(a, b) {
  if (a > b) return a;
  else return b;
}
```

Instructor's cleanup: Don't need "else".
If a is NOT greater than b, the if statement will never execute, so you don't need "else".

```
let number = max(3, 3);
console.log(number);

function max(a, b) {
if (a > b) return a;
return b;
}
```

Instructor's cleanup: conditional operator `?`.
If the condition in (parentheses) evaluates to true, we use the first value.
Otherwise, we use the second value.
In this code, the condition to evaluate is (a > b)

```
let number = max(3, 3);
console.log(number);

function max(a, b) {
return a > b ? a : b;
}
```

## 4.11. (38) Exercise

Implement this function. This was my first try:

```
function isLandscape(width, height) {
  return width > height ? "Yes (Landscape)" : "No (Portrait)";
}

let paper = (5, 10);
console.log(paper);
```

However, it doesn't work. It returns 10 (expected: "No (Portrait)").
Oh, duh, I didn't set `paper` correctly. Should have been `let paper = isLandscape(5,10)`.

Instructor's comments:

- We want to return true or false
- We don't need to explicitly call the conditional statement: `return width > height ? true : false` because `retun width > height;` is already a boolean

## 4.12. (39) FizzBuzz

Starting with this:

```
// Divisible by 3 -> Fizz
// Divisible by 5 -> Buzz
// Divisible by 3 and 5 -> FizzBuzz
// Not divisible by 3 or 5 -> input
// Input is not a number -> 'Not a number'

const output = fizzBuzz(7);
console.log(output);

function fizzBuzz(input) {

}
```

Note: I don't know why we use `const` here and not `let`

My first instinct:

```
function fizzBuzz(input) {
  if (typeof input !== "number") {
    return "Not a number";
  }
  if (input % 3 === 0) {
    if (input % 5 === 0) {
      return "FizzBuzz";
    } else return "Fizz";
  } else if (input % 5 === 0) {
    return "Buzz";
  } else return input;
}

const output = fizzBuzz(15);
console.log(output);
```

Note: You don't need to end with `else` because all our other conditions exit us out of the loop early

I don't like how I have to do `input % 5 === 0` twice, maybe there's a better way

Asked Roy:

- Why do you think we're using `return` instead of `console.log()`?
  - Roy's answer: Better to return a value because if you don't, the value is lost forever. A print statement is just a print statement, you can't do anything with it. So it's good practice.

Roy did it with concatenation

This way does not work!:

```
function fizzBuzz(input) {
  if (typeof input !== "number") {
    return "Not a number";
  }
  if (input % 3 === 0) {
    return "Fizz";
  } else if (input % 5 === 0) {
    return "Buzz";
  } else if (input % 3 === 0 && input % 5 === 0) {
    return "FizzBuzz";
  }

  return input;
}
```

Because setting input to 15 gives us Fizz, because input is divisible by 3. So it sees that first and then exits. Need to reorder the statements:

```
function fizzBuzz(input) {
  if (typeof input !== "number") {
    return "Not a number";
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

const output = fizzBuzz(15);
console.log(output);
```

In Javascript, there is a special value called **Not A Number (NaN)**:

```
if (typeof input !== "number") {
    return NaN;
}
```

## 4.13. (40) Exercise: Demerit Points

Implement this:

```
checkSpeed(50);

function checkSpeed(speed) {

}
```

Assume:

- Speed limit = 70
- If speed = 70 or under --> OK
- Then, for every 5 km above the speed limit, give 1 point
  - 75 --> 1 point
  - 72 --> also 1 point
- 12 points or higher --> License suspended

To calculate, use one of the build in JS functions: `Math.floor()`

My attempt EXCEPT I MISUNDERSTOOD, I thought that 72 should yield 1 point, not "Ok". So the actual way is much simpler.

```
function checkSpeed(speed) {
  if (typeof speed !== "number") {
    return NaN;
  } else if (speed <= 70) {
    return 0;
  } else if (speed >= 125) {
    return "License suspended";
  }

  let diff = Math.floor(speed) - 70;

  if (Math.floor(speed) % 5 === 0) {
    return Math.floor(diff / 5);
  } else return Math.floor(diff / 5 + 1);
}

const points = checkSpeed(124);
console.log(points);
```

Instructor's way:

```
function checkSpeed(speed) {
  if (typeof speed !== "number") {
    return NaN;
  }

  const speedLimit = 70;
  const kmPerPoint = 5;

  if (speed < speedLimit + kmPerPoint) {
    console.log("Ok");
    return;
  }

  const points = Math.floor((speed - speedLimit) / kmPerPoint);
  if (points >= 12) {
    console.log("License suspended");
  } else console.log("Your points: " + points);
}

checkSpeed(129);
```

## 4.14. (41) Exercise: Even and Odd Numbers

Write a function called `showNumbers()` that takes a param called `limit`.

This displays all integers (starting from 0) up until and including `limit`, and displays whether each one is EVEN or ODD.

My attempt (this doesn't handle if the input is a negative number, and doesn't handle non-integers well. It also doesn't put `status` in quotes):

```
function showNumbers(limit) {
  if (typeof limit !== "number") {
    return NaN;
  }

  let status;

  for (let i = 0; i <= limit; i++) {
    if (i % 2 === 0) status = "EVEN";
    else status = "ODD";
    console.log(i + " " + status);
  }
}

showNumbers(10);
```

Instructor's version (also doesn't handle negatives or non-integers):

```
// Instructor's version, one way
function showNumbers(limit) {
    for (let i = 0, i <= limit; i++) {
        if (i % 2 === 0) console.log(i, 'EVEN');
        else console.log(i, 'ODD');
    }
}

// Instructor's version, eliminates the other console.log()
function showNumbers(limit) {
    for (let i = 0, i <= limit; i++) {
        const message = (i % 2 === 0) ? 'EVEN' : 'ODD';
        console.log(i, message);
    }
}
```

Big differences:

- His second way uses a conditional operator instead of an if... else. Both of ours use a variable and one `console.log()` statement

## 4.15. (42) Exercise: Count Truthy

Reminder, example: non-empty string = truthy; empty string = falsy

Reminder: Falsy values (complete list in Javascript):

- undefined
- null
- 0
- false
- ''
- NaN // Not a number

Create a function that gets an array and returns the number of truthy values in the array

My version. NOTE: Need to use `for... of` instead of `for... in`. Otherwise you have to hack it through the index and that's no fun

```
function countTruthy(array) {
  let count = 0;
  for (let item of array) {
    if (item) {
      count++;
    }
  }
  console.log(count);
}
```

Instructor's version. Essentially the same as mine, but does `return` instead of `console.log`:

```
function countTruthy(array){
  let count = 0;
  for (let value of array)
    if (value)
      count++;
  return count;
}
```

## 4.16. (42) Exercise: String Properties

Function that displays all properties of an object that displays the type `string`

My attempt. Note, you can't use `obj.key` here, you have to use `obj[key]` and I don't understand why:

```
function showProperties(obj) {
  for (let key in obj) {
    if (typeof obj[key] === "string") console.log(key, obj[key]);
  }
}
```

Instructor's version: Same as mine!

Technically slightly different: His version did not have curly braces after `for` statement. Technically they're not needed because technically there's only one statement under `for`.
