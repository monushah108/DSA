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

let n = 5;
for (let i = 0; i <= n; i++) {
  let star = "* ";
  let space = " ";
  console.log(space.repeat(n - i + 1) + star.repeat(i));
}

for (let i = n; 0 <= i; i--) {
  let star = "* ";

  let space = " ";
  console.log(space.repeat(n - i) + star.repeat(i));
}
