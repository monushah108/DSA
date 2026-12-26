// bubble sorting

// const arr = [2, 3, 5, 4, 1];
// const n = arr.length;

// for (let i = 0; i <= n; i++) {
//   for (let j = 0; j <= n; j++) {
//     if (arr[j] > arr[i]) {
//       let temp = arr[j];
//       arr[j] = arr[i];
//       arr[i] = temp;
//     }
//   }
// }

// console.log(arr); T.C = o(n2)

// merge sorting

// function mergeSort(arr, low, high) {
//   if (low >= high) return;

//   const mid = Math.floor((low + high) / 2);

//   mergeSort(arr, low, mid);
//   mergeSort(arr, mid + 1, high);

//   merge(arr, low, mid, high);
// }

// function merge(arr, low, mid, high) {
//   const temp = [];

//   let left = low;
//   let right = mid + 1;

//   // Compare elements from both halves
//   while (left <= mid && right <= high) {
//     if (arr[left] <= arr[right]) {
//       temp.push(arr[left]);
//       left++;
//     } else {
//       temp.push(arr[right]);
//       right++;
//     }
//   }

//   // Copy remaining elements from left half
//   while (left <= mid) {
//     temp.push(arr[left]);
//     left++;
//   }

//   // Copy remaining elements from right half
//   while (right <= high) {
//     temp.push(arr[right]);
//     right++;
//   }

//   // Copy sorted elements back into original array
//   for (let i = 0; i < temp.length; i++) {
//     arr[low + i] = temp[i];
//   }
// }

// // Example
// const arr = [38, 27, 43, 3, 9, 82, 10];

// mergeSort(arr, 0, arr.length - 1);

// console.log(arr);

// Quick sort

// function quickSort(arr, low, high) {
//   if (low < high) {
//     const partitionIndex = partition(arr, low, high);

//     quickSort(arr, low, partitionIndex - 1);
//     quickSort(arr, partitionIndex + 1, high);
//   }
// }

// function partition(arr, low, high) {
//   const pivot = arr[low];

//   let i = low;
//   let j = high;

//   while (i < j) {
//     while (i <= high && arr[i] <= pivot) {
//       i++;
//     }

//     while (j >= low && arr[j] > pivot) {
//       j--;
//     }

//     if (i < j) {
//       [arr[i], arr[j]] = [arr[j], arr[i]];
//     }
//   }

//   [arr[low], arr[j]] = [arr[j], arr[low]];

//   return j;
// }

// const arr = [8, 3, 5, 1, 9, 2, 7];

// quickSort(arr, 0, arr.length - 1);

// console.log(arr);
