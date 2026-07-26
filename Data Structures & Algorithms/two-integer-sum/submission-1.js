class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {

        const map= {}

        for(let i = 0; i<nums.length; i++) {

            let difference = target - nums[i]

            if(map[difference]!= undefined) {
                    return [i, map[difference]]
            } 

            map[nums[i]] = i
        }
    }
}
