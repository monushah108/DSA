/* next permutation */

// let nums = [1, 2, 3];
// function nextPermutation(nums) {
//   let n = nums.length;
//   let index = -1;
//   for (let i = n - 2; i >= 0; i--) {
//     if (nums[i] < nums[i + 1]) {
//       index = i;
//       break;
//     }
//   }

//   if (index == -1) {
//     nums.reverse();
//     return nums;
//   }

//   for (let i = n; i > index; i--) {
//     if (nums[i] > nums[index]) {
//       let temp = nums[index];
//       nums[index] = nums[i];
//       nums[i] = temp;
//       break;
//     }
//   }

//   nums.reverse();
//   return nums;
// }

// console.log(nextPermutation(nums));

/*  121. Best Time to Buy and Sell Stock  */

// let prices = [7, 6, 4, 3, 1];

// var maxProfit = function (prices) {
//   let n = prices.length;
//   let mini = prices[0];
//   let maxProfit = 0;
//   for (let i = 0; i < n; i++) {
//     let cost = prices[i] - mini;
//     maxProfit = Math.max(maxProfit, cost);
//     mini = Math.min(prices[i], mini);
//   }

//   return maxProfit;
// };

// console.log(maxProfit(prices));

/* 2149. Rearrange Array Elements by Sign */
// let nums = [3, 1, -2, -5, 2, -4];
// var rearrangeArray = function (nums) {
//   let n = nums.length;
//   let neg = 1,
//     pos = 0;
//   let arr = [];
//   for (let i = 0; i < n; i++) {
//     if (nums[i] > 0) {
//       arr[pos] = nums[i];

//       pos += 2;
//     } else {
//       arr[neg] = nums[i];

//       neg += 2;
//     }
//   }

//   return arr;
// };

// console.log(rearrangeArray(nums));

/* 1. Two Sum */
// let nums = [2, 7, 11, 15];
// var twoSum = function (nums, target) {
//   let n = nums.length;
//   let left = 0,
//     right = n - 1;

//   while (left < right) {
//     let sum = nums[left] + nums[right];

//     if (sum == target) {
//       return nums[right];
//     } else if (left < n) left++;
//     else right--;
//   }

//   return nums[left];
// };
// console.log(twoSum(nums, 9));

/* 73. Set Matrix Zeroes */

// let matrix = [
//   [0, 1, 2, 0],
//   [3, 4, 5, 2],
//   [1, 3, 1, 5],
// ];

// var setZeroes = function (matrix) {
//   const col = new Map();
//   let n = matrix.length;
//   for (let i = 0; i < n; i++) {
//     for (let j = 0; j < n; j++) {
//       if (matrix[i][j] == 0) {
//         col.set(i, j);
//         console.log(matrix[i][j] == 0, matrix[i][j]);
//       }
//     }
//   }

//   return col;
// };
// MSG : NOT SOLVED
// console.log(setZeroes(matrix));

/* 54. Spiral Matrix */

// let matrix = [
//   [1, 2, 3],
//   [4, 5, 6],
//   [7, 8, 9],
// ];

// var rotate = function (matrix) {
//   const n = matrix.length;
//   for (let i = 0; i < n; i++) {
//     for (let j = i + 1; j < n; j++) {
//       let temp = matrix[i][j];
//       matrix[i][j] = matrix[j][i];
//       matrix[j][i] = temp;
//     }
//   }

//   for (let i = 0; i < n; i++) {
//     matrix[i].reverse();
//   }
// };

// console.log(rotate(matrix));
// console.log(matrix);

/* 

560. Subarray Sum Equals K */

// let nums = [1, 2, 3],
//   k = 3;
// var subarraySum = function (nums, k) {
//   let n = nums.length;
//   let maxSub = 0;
//   let len = 0;
//   for (let i = 0; i < n; i++) {
//     maxSub += nums[i];
//     len++;
//     if (maxSub == k) {
//       return len;
//     }
//   }
// };

// console.log(subarraySum(nums, k));

// Majority Element-I

// Given an integer array nums of size n, return the majority element of the array.

// The majority element of an array is an element that appears more than n/2 times in the array. The array is guaranteed to have a majority element.

// let nums = [7, 0, 0, 1, 7, 7, 2, 7, 7];

// Output: 7

// function majorityElement(nums) {
//   let cnt = 0;
//   let el = 0;
//   let n = nums.length;
//   for (let i = 0; i < n; i++) {
//     if (cnt == 0) {
//       cnt++;
//       el = nums[i];
//     } else if (nums[i] == el) {
//       cnt++;
//     } else {
//       cnt--;
//     }
//   }

//   let cnt1 = 0;
//   for (let i = 0; i < n; i++) {
//     if (nums[i] == el) cnt1++;
//   }

//   if (cnt1 > n / 2) return el;
// }
// console.log(majorityElement(nums));

// let nums = [1, 2, 5, 3, 1, 2];

// Output: [5, 3, 2]
// function leaders(nums) {
//   let arr = [];
//   let n = nums.length;
//   let max = 0;

//   for (let i = n; i > 0; i--) {
//     if (max < nums[i]) {
//       arr.push(nums[i]);
//       max = nums[i];
//     }
//   }
//   return arr;
// }

// console.log(leaders(nums));

// Print the matrix in spiral manner

// Given an M * N matrix, print the elements in a clockwise spiral manner.

// Return an array with the elements in the order of their appearance when printed in a spiral manner.

// let matrix = [
//   [1, 2, 3],
//   [4, 5, 6],
//   [7, 8, 9],
// ];

// Output: [1, 2, 3, 6, 9, 8, 7, 4, 5];

// function spiralOrder(matrix) {
//   let arr = [];
//   let left = 0;
//   let top = 0;
//   let right = matrix[0].length - 1;
//   let bottom = matrix.length - 1;

//   while (top <= bottom && left <= right) {
//     for (let i = left; i <= right; i++) {
//       arr.push(matrix[top][i]);
//     }
//     top++;
//     for (let i = top; i <= bottom; i++) {
//       arr.push(matrix[i][right]);
//     }
//     right--;
//     for (let i = right; i >= left; i--) {
//       arr.push(matrix[bottom][i]);
//     }
//     bottom--;
//     for (let i = bottom; i >= top; i--) {
//       arr.push(matrix[i][left]);
//     }
//     left++;
//   }
//   return arr;
// }
// console.log(spiralOrder(matrix));

/*
 Pascal's Triangle I
Pascal[r][c]=Pascal[r−1][c−1]+Pascal[r−1][c]

where indexing is 1-based
Example 1:
Input: r = 4, c = 2
Output: 3
Explanation:
The Pascal's Triangle is as follows:

1
1 1
1 2 1
1 3 3 1

Thus, value at row 4 and column 2 = 3
*/

// function pascalTriangleI(numRows) {
//   let result = [];

//   for (let i = 0; i < numRows; i++) {
//     let row = Array(i + 1).fill(1);

//     for (let j = 1; j < i; j++) {
//       row[j] = result[i - 1][j] + result[i - 1][j - 1];
//     }

//     result.push(row);
//   }

//   return result;
// }
// console.log(pascalTriangleI(4));

// pascal Triangle nCr

// function pascalTriangle(r, c) {
//   let ans = 1;

//   for (let i = 0; i < c; i++) {
//     ans = ans * (r - i);
//     ans = ans / (i + 1);
//   }

//   return ans;
// }

// console.log(pascalTriangle(4, 2));

// function pascalTriangleIII(r) {
//   let result = [];
//   for (let i = 0; i < r; i++) {
//     let row = Array(i + 1).fill(1);

//     for (let j = 1; j < i; j++) {
//       row[j] = result[i - 1][j] + result[i - 1][j - 1];
//     }

//     result.push(row);
//   }
//   return result[r - 1];
// }

// console.log(pascalTriangleII(4));

// pascal row list print
// function getRow(row) {
//   let ans = 1;
//   let result = [];
//   for (let col = 1; col < row; col++) {
//     ans = ans * (row - col);
//     ans = ans / col;
//     result.push(ans);
//   }
//   result.unshift(1);

//   return result;
// }

// console.log(getRow(3));

// 48. Rotate Image
let matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];
// Output: [[7,4,1],[8,5,2],[9,6,3]]

function rotate(matrix) {
  const n = matrix.length;
}

console.log(rotate(matrix));
