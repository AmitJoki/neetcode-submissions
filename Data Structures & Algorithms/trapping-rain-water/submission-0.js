class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
        let sum = 0;
        if (height.length < 3) return 0;
        let maxLeft = 0;
        for (let i = 1; i < height.length; i++) {
            debugger;
            let maxRight = 0;
            let num = height[i];
            maxLeft = Math.max(maxLeft, height[i - 1]);
            if (maxLeft < num) continue;
            for (let j = i + 1; j < height.length; j++) {
                maxRight = Math.max(maxRight, height[j]);
            }
            const value = Math.min(maxLeft, maxRight) - num;
            if (value > 0) sum += value;
        }
        return sum;
    }
}
(new Solution()).trap([0,2,0,3,1,0,1,3,2,1]);