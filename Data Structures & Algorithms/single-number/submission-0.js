class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    singleNumber(nums) {
        let agg = 0
        for (const num of nums) {
            agg ^= num
        }
        return agg
    }
}
