/* move zeros to end */

// const nums = [0, 1, 4, 0, 5, 2];

// function moveZeros(nums) {
//   let n = nums.length;
//   let k = 0;
//   for (let i = 0; i < n; i++) {
//     if (nums[i] !== 0) {
//       nums[k] = nums[i];
//       k++;
//     }
//   }

//   console.log(k);

//   while (k < n) {
//     nums[k] = 0;
//     k++;
//   }

//   return nums;
// }

/* linear Search *
// let nums = [2, 3, 4, 5, 3];
// let target = 6;

// function LinerS(nums, target) {
//   for (let i = 0; i < nums.length; i++) {
//     if (nums[i] == target) return 1;
//   }

//   return -1;
// }

// console.log(LinerS(nums, target));

/* union of two sorted arrays */
// let nums1 = [3, 4, 6, 7, 9, 9],
//   nums2 = [1, 5, 7, 8, 8];

// function unionArray(nums1, nums2) {
//   const set = new Set([...nums1, ...nums2]);
//   const unArr = [...set];

//   const n = unArr.length;
//   for (let i = 0; i < n; i++) {
//     for (let j = i + 1; j < n; j++) {
//       if (unArr[i] > unArr[j]) {
//         let temp = unArr[i];
//         unArr[i] = unArr[j];
//         unArr[j] = temp;
//       }
//     }
//   }

//   return unArr;
// }

// console.log(unionArray(nums1, nums2));

/*
* 
find missing number
*
*/
// let nums = [0, 1, 2, 4, 5, 6];
// function misNo(nums) {
//   const n = nums.length;

//   for (let i = 0; i <= n; i++) {
//     if (!nums.includes(i)) {
//       return i;
//     }
//   }
// }
// console.log(misNo(nums));

/* max consecutive ones */
// let nums = [0];
// function findMaxConsecutiveOnes(nums) {
//   const n = nums.length;
//   let max = 0;
//   let count = 0;
//   let k = 0;
//   for (let i = 0; i < n; i++) {
//     if (nums[k] == nums[i] && nums[i] > 0) {
//       count++;
//     } else if (nums[k] != nums[i]) {
//       k = i;
//       max = Math.max(max, count);
//       count = 1;
//     }
//   }
//   max = Math.max(max, count);
//   return max;
// }

// console.log(findMaxConsecutiveOnes(nums));

/* single Number -1 */

// let nums = [4, 1, 2, 1, 2];

// function singleNumber(nums) {
//   const n = nums.length;

//   const map = new Map();

//   for (let i = 0; i < n; i++) {
//     let count = 0;
//     for (let j = 0; j < n; j++) {
//       if (nums[j] == nums[i]) {
//         count++;
//       }
//     }
//     map.set(count, nums[i]);
//   }

//   return map.get(1);
// }

// console.log(singleNumber(nums));

/* longest subArray with sum k */
// let nums = [10, 5, 2, 7, 1, 9],
//   k = 10;
// function longestSubarray(nums, k) {
//   let n = nums.length;

//   let len = 0;
//   for (let i = 0; i < n; i++) {
//     let sum = 0;
//     for (let j = i; j < n; j++) {
//       sum += nums[j];
//       if (sum == k) {
//         len = Math.max(len, j - i + 1);
//       }
//     }
//   }
//   return len;
// }

// console.log(longestSubarray(nums, k));

/* sort colors */

// function sortColors(nums) {
//   let n = nums.length;
//   let left = 0, mid = 0
//     right = n - 1;

//   for (let i = 0; i < n; i++) {
//      if(nums[left] == nums[mid]) {
//       let temp = nums[left]
//       nums[left] = nums[mid]
//       nums[mid] = temp
//         left++
//         mid++
//      }
//      else if (nums[mid] == 1 ) mid++

//      else {
//       let temp = nums[high]
//       nums[high] = nums[mid]
//       nums[mid] = temp
//       high--
//      }
//   }
// }

/* kadane's algo */
// let nums = [-2, -3, -5, -2, -7, -4];
// function maxSubArray(nums) {
//   let n = nums.length;
//   let max = 0;
//   let sum = 0;
//   for (let i = 0; i < n; i++) {
//     sum += nums[i];

//     max = Math.max(sum, max);

//     if (sum < 0) {
//       sum = 0;
//     }
//   }

//   return max;
// }
// console.log(maxSubArray(nums));

// second largest element

// const nums = [8, 8, 7, 6, 5];

// Output: 7

// Given an array of integers nums, return the second-largest element in the array. If the second-largest element does not exist, return -1.

// function secondLargestElement(nums) {
//    let sortedNums = nums.sort((a, b) => b - a);

//   for (let i = 1; i < sortedNums.length; i++) {
//     if (sortedNums[i] < sortedNums[i - 1]) {
//       return sortedNums[i];
//     }
//   }

//    return -1;

// }

// console.log(secondLargestElement(nums));

// Maximum Consecutive Ones

// Given a binary array nums, return the maximum number of consecutive 1s in the array.
// A binary array is an array that contains only 0s and 1s.

// const nums = [1, 1, 0, 0, 1, 1, 1, 0];

// Output: 3;

// var findMaxConsecutiveOnes = function (nums) {
//   const n = nums.length;
//   let max = 0;
//   let count = 0;
//   let k = 0;
//   for (let i = 0; i < n; i++) {
//     if (nums[k] == nums[i] && nums[i] > 0) {
//       count++;
//     } else if (nums[k] != nums[i]) {
//       k = i;
//       max = Math.max(max, count);
//       count = 1;
//     }
//   }
//   max = Math.max(max, count);
//   return max;
// };

// console.log(findMaxConsecutiveOnes(nums));

// Left Rotate Array by One

// Given an integer array nums, rotate the array to the left by one.

// Note: There is no need to return anything, just modify the given array.
// let nums = [1, 2, 3, 4, 5];

// Output: [2, 3, 4, 5, 1]

// function rotateArrayByOne(arr) {
//   const n = arr.length;
//   let temp = arr[0];
//   for (let i = 1; i < n; i++) {
//     arr[i - 1] = arr[i];
//   }
//   arr[n - 1] = temp;
//   return arr;
// }

// console.log(rotateArrayByOne(nums));

// let nums = [3, 4, 1, 5, 3, -5],
//   k = 8;
// function rotateArray(arr, k) {
//   const n = arr.length;

//   for (let i = 0; i < k; i++) {
//     let temp = arr[0];
//     for (let i = 1; i < n; i++) {
//       arr[i - 1] = arr[i];
//     }
//     arr[n - 1] = temp;
//   }

//   return arr;
// }
// console.log(rotateArray(nums, k));

// Remove duplicates from sorted array

// Given an integer array nums sorted in non-decreasing order, remove all duplicates in-place so that each unique element appears only once.

// Return the number of unique elements in the array.

// If the number of unique elements be k, then,

// Change the array nums such that the first k elements of nums contain the unique values in the order that they were present originally.
// The remaining elements, as well as the size of the array does not matter in terms of correctness.
// The driver code will assess correctness by printing and checking only the first k elements of the modified array.
// An array sorted in non-decreasing order is an array where every element to the right of an element is either equal to or greater in value than that element.

// let nums = [0, 0, 3, 3, 5, 6];

// // Output: 4

// function removeDuplicates(nums) {
//   let i = 0;
//   for (let j = 1; j < nums.length; j++) {
//     if (nums[i + 1] != nums[j]) {
//       i++;
//     }
//   }
//   return i + 1;
// }
// console.log(removeDuplicates(nums));

//  Intersection of two sorted arrays

// let nums1 = [1, 2, 2, 3, 3, 3],
//   nums2 = [2, 3, 3, 4, 5, 7];

// function intersectionArray(nums1, nums2) {
//   const firstSet = new Set(nums1);
//   const intersectionSet = new Set();

//   for (const value of nums2) {
//     if (firstSet.has(value)) {
//       intersectionSet.add(value);
//     }
//   }

//   const intersectionResult = Array.from(intersectionSet);

//   intersectionResult.sort((a, b) => a - b);

//   return intersectionResult;
// }

// console.log(intersectionArray(nums1, nums2));
