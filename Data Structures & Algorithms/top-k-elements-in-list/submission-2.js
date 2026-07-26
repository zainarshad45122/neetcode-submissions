class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {

         // Count how many times each number appears
    const frequency = new Map();

    for (const num of nums) {
        frequency.set(num, (frequency.get(num) || 0) + 1);
    }

    // buckets[i] stores all numbers that appear i times
    const buckets = Array.from(
        { length: nums.length + 1 },
        () => []
    );

    // Put each number into its corresponding frequency bucket
    for (const [num, count] of frequency) {
        buckets[count].push(num);
    }

    const result = [];

    // Start from the highest possible frequency
    for (let count = nums.length; count > 0; count--) {

        // Skip empty buckets
        if (buckets[count].length === 0) continue;

        // Add every number in this bucket
        for (const num of buckets[count]) {
            result.push(num);

            // Stop once we've collected k numbers
            if (result.length === k) {
                return result;
            }
        }
    }
    }
}
