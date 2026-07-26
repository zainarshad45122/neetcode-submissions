class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {

        if(s.length!=t.length) {
            return false
        }

        const count = {}

        for(let char of s) {
            if(count[char]){
                count[char]++
            }else {
                count[char] = 1
            }
        }
        for(let char of t) {
            if(!count[char]){
                return false
            }
                 count[char]--
            
        }
        return true
    }
}
