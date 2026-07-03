/* next permutation */

let nums = [1, 2, 3];
function nextPermutation(nums) {
  let n = nums.length;
  let index = -1;
  for (let i = n - 2; i >= 0; i--) {
    if (nums[i] < nums[i + 1]) {
      index = i;
      break;
    }
  }

  if (index == -1) {
    nums.reverse();
    return nums;
  }

  for (let i = n; i > index; i--) {
    if (nums[i] > nums[index]) {
      let temp = nums[index];
      nums[index] = nums[i];
      nums[i] = temp;
      break;
    }
  }

  nums.reverse();
  return nums;
}

console.log(nextPermutation(nums));
