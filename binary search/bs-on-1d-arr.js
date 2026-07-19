// let nums = [-1, 0, 3, 5, 9, 12],
//   target = 9;
// function search(nums, k) {
//   let st = 0,
//     end = nums.length - 1;
//   while (st <= end) {
//     let mid = Math.floor((st + end) / 2);
//     if (k > nums[mid]) st = mid + 1;
//     else if (k < nums[mid]) end = mid - 1;
//     else return mid;
//   }

//   return -1;
// }

// console.log(search(nums, target));

// let nums = [3, 5, 8, 15, 19],
//   x = 9;

// function lowerBound(nums, x) {
//   let st = 0,
//     end = nums.length - 1;
//   let ans = nums.length;
//   while (st <= end) {
//     let mid = Math.floor(st + (st + end) / 2);
//     if (x <= nums[mid]) {
//       ans = mid;
//       end = mid - 1;
//     } else {
//       st = mid + 1;
//     }
//   }

//   return ans;
// }

// console.log(lowerBound(nums, x));
let nums = [3, 5, 8, 15, 19],
  x = 3;
function upperBound(nums, x) {
  let low = 0,
    high = nums.length - 1;
  while (low <= high) {
    let mid = Math.floor((low + high) / 2);

    if (nums[mid] <= x) {
      low = mid + 1;
    } else high = mid - 1;
  }
  return low;
}

console.log(upperBound(nums, x));
