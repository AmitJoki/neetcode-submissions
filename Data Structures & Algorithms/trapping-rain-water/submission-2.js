class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
        let left = 0, right = 0, sum = 0, rights = [];
        for (let i = height.length - 2; i >= 0;i--) {
            right = Math.max(right, height[i + 1]);
            rights[i] = right;
        }
        for (let i = 1; i < height.length - 1; i++) {
            left = Math.max(left, height[i - 1]);
            const value = Math.min(left, rights[i]) - height[i];
            if (value > 0) sum += value;
        }
        return sum;
    }
}
