class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const res = []
        let left = 1;
        let right = 1;
        for (let i = 0; i < nums.length; i++) {
            res[i] = left;
            left *= nums[i];
        }
        for (let i = nums.length - 2; i >= 0; i--) {
            right *= nums[i + 1]
            res[i] *= right;
        }
        return res;
    }
}
