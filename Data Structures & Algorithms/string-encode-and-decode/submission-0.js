class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
  encode(strs) {
        let encoded = "";

        for (const str of strs) {
            encoded += str.length + "#" + str;
        }

        return encoded;
    }

    /**
     * @param {string} s
     * @return {string[]}
     */
    decode(s) {
        const result = [];
        let i = 0;

        while (i < s.length) {

            // Find '#'
            let j = i;
            while (s[j] !== "#") {
                j++;
            }

            // Length of current string
            const length = Number(s.substring(i, j));

            // Move past '#'
            j++;

            // Read exactly 'length' characters
            result.push(s.substring(j, j + length));

            // Move to next encoded string
            i = j + length;
        }

        return result;
    }
}
