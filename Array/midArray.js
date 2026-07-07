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
