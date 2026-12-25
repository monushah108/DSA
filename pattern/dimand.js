// Upper left triangle

// *
// * *
// * * *
// * * * *
// * * * * *

// let n = 5;
// for (let i = 0; i <= n; i++) {
//   let str = "* ";
//   console.log(str.repeat(i));
// }

// * * * * *
//   * * * *
//     * * *
//       * *
//         *

// let n = 5;
// for (let i = n; 0 <= i; i--) {
//   let star = "* ";

//   let space = " ";
//   console.log(space.repeat(n - i) + star.repeat(i));
// }

//      *
//     * *
//    * * *
//   * * * *
//  * * * * *
// * * * * *
//  * * * *
//   * * *
//    * *
//     *

// let n = 5;
// for (let i = 1; i <= n; i++) {
//   let star = "*";
//   let space = " ";
//   console.log(space.repeat(n - i + 1) + star.repeat(i));
// }

// for (let i = n; 1 <= i; i--) {
//   let star = "*";

//   let space = " ";
//   console.log(space.repeat(n - i) + star.repeat(i));
// }

//     *
//    * *
//   *   *
//  *     *
// *       *
//  *     *
//   *   *
//    * *
//     *

// let n = 5;
// for (let i = 0; i <= n; i++) {
//   let line = " ";
//   for (let j = 0; j <= n; j++) {
//     if (j == 0 || j == i) line += j;
//     else line += " ";
//   }
//   console.log(line);
// }

// for (let i = n; i >= 0; i--) {
//   let line = " ";
//   for (let j = n; j >= 0; j--) {
//     if (j == 0 || j == i) line += j;
//     else line += " ";
//   }
//   console.log(line);
// }

// *********
// **** ****
// ***   ***
// **     **
// *       *
// **     **
// ***   ***
// **** ****
// *********

let n = 5;
