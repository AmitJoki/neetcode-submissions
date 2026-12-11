class Solution {
    /**
     * @param {number} prices
     * @return {number}
     */
    maxProfit(prices) {
        let max = 0;
        let buy = 0;
        let sell = 1;
        while (buy < sell && sell < prices.length) {
            if (prices[buy] > prices[sell]) {
                buy = sell;
                sell++
            } else {
                max = Math.max(prices[sell] - prices[buy], max);
                sell++
            }
        }
        return max;
    }
}
