class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
   dailyTemperatures(temperatures) {
    // Result array filled with 0.
    // If a warmer day is never found, it stays 0.
    const result = new Array(temperatures.length).fill(0);

    // Stack stores indices of days.
    const stack = [];

    for (let i = 0; i < temperatures.length; i++) {

        // While today's temperature is warmer than the
        // temperature at the top index of the stack...
        while (
            stack.length > 0 &&
            temperatures[i] > temperatures[stack[stack.length - 1]]
        ) {

            // Remove the previous colder day.
            const previousIndex = stack.pop();

            // Number of days waited.
            result[previousIndex] = i - previousIndex;
        }

        // Current day now waits for a warmer future day.
        stack.push(i);
    }

    return result;
}
}
