class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        /// [1, 1, 2, 8]
        /// [48, 24, 6, 1]
        const left = [];
        for (let i = 0; i < nums.length; i++) {
            const result = nums[i - 1] * left[i - 1];
            left[i] = isNaN(result) ? 1 : result;
        }
        const right = [];
        for (let i = nums.length - 1; i >= 0; i--) {
            const result = nums[i + 1] * right[i + 1];
            right[i] = isNaN(result) ? 1 : result;
        }
        const result = [];
        for (let i = 0; i < nums.length; i++) {
            result.push(left[i] * right[i]);
        }
        return result;
    }
}
