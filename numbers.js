// My version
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

// showNumbers(10);

// // Instructor's version, one way
// function showNumbers(limit) {
//     for (let i = 0, i <= limit; i++) {
//         if (i % 2 === 0) console.log(i, 'EVEN');
//         else console.log(i, 'ODD');
//     }
// }

// // Instructor's version, eliminates the other console.log()
// function showNumbers(limit) {
//     for (let i = 0, i <= limit; i++) {
//         const message = (i % 2 === 0) ? 'EVEN' : 'ODD';
//         console.log(i, message);
//     }
// }
