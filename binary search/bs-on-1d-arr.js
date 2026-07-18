let nums = [-1, 0, 3, 5, 9, 12],
  target = 9;
function search(nums, k) {
  let st = 0,
    end = nums.length - 1;
  while (st <= end) {
    let mid = Math.floor((st + end) / 2);
    if (k > nums[mid]) st = mid + 1;
    else if (k < nums[mid]) end = mid - 1;
    else return mid;
  }

  return -1;
}

console.log(search(nums, target));
