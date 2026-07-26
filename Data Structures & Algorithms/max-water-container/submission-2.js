class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
          let left = 0;
    let right = heights.length - 1;

    // Store the maximum water found so far
    let maxWater = 0;

    // Keep checking until the two pointers meet
    while (left < right) {

        // Width is the distance between the two bars
        const width = right - left;

        // The shorter bar determines how much water can be stored
        const h = Math.min(heights[left], heights[right]);

        // Calculate the current container's area and update the maximum if needed
        maxWater = Math.max(maxWater, width * h);

        // Move the pointer pointing to the shorter bar.
        // Moving the taller bar cannot increase the area because:
        // 1. The width will decrease.
        // 2. The shorter bar is still the limiting height.
        if (heights[left] < heights[right]) {
            left++;
        } else {
            right--;
        }
    }

    // Return the largest area found
    return maxWater;
    }
}
