class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
          let left = 0;
    let right = nums.length - 1;

    // Continue while there is still a valid search range
    while (left <= right) {

        // Find the middle index
        const mid = Math.floor((left + right) / 2);

        // Found the target
        if (nums[mid] === target) {
            return mid;
        }

        // Target is larger
        // Ignore the left half (including mid)
        if (nums[mid] < target) {
            left = mid + 1;
        }

        // Target is smaller
        // Ignore the right half (including mid)
        else {
            right = mid - 1;
        }
    }

    // Target doesn't exist
    return -1;
    }
}
