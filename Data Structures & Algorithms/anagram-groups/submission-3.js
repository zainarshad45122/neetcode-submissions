class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const map = new Map()

        for(const str of strs) {

            const frequency= new Array(26).fill(0)

            for(const ch of str) {
                const index = ch.charCodeAt(0) - 'a'.charCodeAt(0)

                 frequency[index]++;
            }

            const key = frequency.join('#')

       if (!map.has(key)) {
            map.set(key, []);
        }

        // Add the original string to its anagram group.
        map.get(key).push(str);
        }
         return [...map.values()];
    }
}
