function countTruthy(array) {
  let count = 0;
  for (let item of array) {
    if (item) {
      count++;
    }
  }
  console.log(count);
}

//countTruthy([1, 2, NaN, 3]);

//countTruthy([1, 2, 3]);

countTruthy([undefined, "apples", 2, 0, "", NaN, 1.4]);

// for (let color of colors) console.log(color);
