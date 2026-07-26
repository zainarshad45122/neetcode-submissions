class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        //store number index
        const map = {}
        for(let i = 0; i< nums.length; i++ ){

            // Number we need to complete the target.
            const difference = target - nums[i]

            // If we've already seen the required number,
            // we've found the answer.
            if(map[difference]!=undefined) {
                return [map[difference], i]
            }
            map[nums[i]] = i
        }

    }
}
