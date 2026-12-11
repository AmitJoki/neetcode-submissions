class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let product = 1;
        let zeroIndices = []
        for (let i = 0; i < nums.length; i++) {
            if (nums[i]) product *= nums[i]
            else zeroIndices.push(i)
        }
        return nums.map((n, i) => {
            const isZero = n == 0;
            const hasOtherZeroes = !!zeroIndices.filter(idx => idx !== i).length;
            if (hasOtherZeroes) return 0;
            if (isZero && !hasOtherZeroes) return product
            return product / n;
        });
    }
}
