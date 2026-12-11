class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let max = 0;
        const len = heights.length;
        let l = 0;
        let r = len - 1;
        while (l < r) {
            const left = heights[l];
            const right = heights[r];
            const area = (r - l) * Math.min(left, right);
            max = Math.max(area, max);
            if (left < right) l++;
            else r--;
        }
        return max;
    }
}
