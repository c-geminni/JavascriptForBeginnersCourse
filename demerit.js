// Speed limit = 70
// For every 5 km above 70 = 1 point
// 72 -> 1 point
// 75 -> 1 point
// 80 -> 2 points
// If a driver gets more than 12 points = License suspended
// Use Math.floor();

// My way:

// function checkSpeed(speed) {
//   if (typeof speed !== "number") {
//     return NaN;
//   } else if (speed <= 70) {
//     return 0;
//   } else if (speed >= 125) {
//     return "License suspended";
//   }

//   let diff = Math.floor(speed) - 70;

//   if (Math.floor(speed) % 5 === 0) {
//     return Math.floor(diff / 5);
//   } else return Math.floor(diff / 5 + 1);
// }

// const points = checkSpeed(124);
// console.log(points);

// Instructor's way:
// OH I misunderstood. I thought 72 -> 1, but ACTUALLY 72 -> 0
// Lemme redo that real quick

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
