// square pattern:

/*
01234
0   4
0   4
0   4
01234 
 */

// ((row = 4), (column = 4));

// for (let i = 0; i <= row; i++) {
//   let line = "";
//   for (let j = 0; j <= column; j++) {
//     if (j == 0 || j == column || i == 0 || i == row) {
//       line += j;
//     } else {
//       line += " ";
//     }
//   }

//   console.log(line);
// }

// hollow square with hollow square
// let row = 4,
//   column = 4;

// for (let i = 0; i <= row; i++) {
//   let line = "";
//   for (let j = 0; j <= column; j++) {
//     let center = i == row / 2 && j == column / 2;
//     if (center) {
//       line += "* ";
//     } else {
//       line += j + " ";
//     }
//   }

//   console.log(line);
// }
// 0 1 2 3 4
// 0 1 2 3 4
// 0 1 * 3 4
// 0 1 2 3 4
// 0 1 2 3 4

// hollow square with inner square

// 01234
// 0***4
// 0* *4
// 0***4
// 01234

// let row = 4,
//   column = 4;

// for (let i = 0; i <= row; i++) {
//   let line = "";
//   for (let j = 0; j <= column; j++) {
//     let outter = j == 0 || j == column || i == 0 || i == row;
//     let inner = j == 1 || j == column - 1 || i == 1 || i == row - 1;
//     if (outter) {
//       line += j;
//     } else if (inner) {
//       line += "*";
//     } else {
//       line += " ";
//     }
//   }

//   console.log(line);
// }
