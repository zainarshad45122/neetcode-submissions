class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
         const map = new Map();

    // Process each string
    for (const str of strs) {

        // Store only the characters that actually appear.
        const count = {};

        // Count the frequency of each character.
        for (const ch of str) {
            count[ch] = (count[ch] || 0) + 1;
        }

        // Convert the object into a unique key.
        //
        // Example:
        // { a:1, c:1, t:1 }
        //
        // becomes
        //
        // "a1c1t1"
        //
        // Since object keys are inserted in the order we encounter them,
        // we must sort them first so that anagrams generate the same key.
        const key = Object.keys(count)
            .sort()
            .map(ch => `${ch}${count[ch]}`)
            .join("");

        // Create a new group if needed.
        if (!map.has(key)) {
            map.set(key, []);
        }

        // Add the original string to its group.
        map.get(key).push(str);
    }

    return [...map.values()];
    }
}
