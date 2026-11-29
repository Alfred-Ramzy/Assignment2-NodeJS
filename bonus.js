var findKthPositive = function (arr, k) {
  let i = 0;
  let num = 1;
  let missing = 0;

  while (true) {
    if (i < arr.length && arr[i] == num) {
      i++;
    } else {
      missing++;
      if (missing == k) {
        return num;
      }
    }
    num++;
  }
};
