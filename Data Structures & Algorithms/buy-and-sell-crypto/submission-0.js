class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {

         // Cheapest price we've seen so far
    let minPrice = prices[0];

    // Best profit found so far
    let maxProfit = 0;

    // Start from the second day
    for (let i = 1; i < prices.length; i++) {

        // If today's price is cheaper, remember it
        if (prices[i] < minPrice) {
            minPrice = prices[i];
        } else {
            // Profit if we sell today
            const profit = prices[i] - minPrice;

            // Update the maximum profit
            maxProfit = Math.max(maxProfit, profit);
        }
    }

    return maxProfit;
    }
}
