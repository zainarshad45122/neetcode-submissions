class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
         // Stack to store opening brackets.
    // We'll push opening brackets and pop them when we find matching closing brackets.
    const stack = [];

    // Mapping of each closing bracket to its corresponding opening bracket.
    const pairs = {
        ')': '(',
        ']': '[',
        '}': '{'
    };

    // Iterate through every character in the string.
    for (const ch of s) {

        // If the current character is NOT a closing bracket,
        // it must be an opening bracket ('(', '[', or '{').
        if (!(ch in pairs)) {

            // Save the opening bracket for future matching.
            stack.push(ch);

        } else {

            // Current character is a closing bracket.
            // Remove the most recent opening bracket from the stack.
            const top = stack.pop();

            // Check if the popped opening bracket matches
            // the expected opening bracket for this closing bracket.
            //
            // Example:
            // ch = ')'
            // pairs[ch] = '('
            //
            // If top !== '(' then brackets don't match.
            if (top !== pairs[ch]) {
                return false;
            }
        }
    }

    // If the stack is empty, every opening bracket found
    // a matching closing bracket.
    //
    // If not empty, there are unmatched opening brackets.
    return stack.length === 0;
    }
}
