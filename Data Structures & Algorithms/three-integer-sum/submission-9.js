class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        nums.sort((a, b) => a - b);
        const res = [];
        for (let i = 0; i < nums.length; i++) {
            const num = nums[i];
            if (i > 0 && num == nums[i - 1]) continue;
            const required = -num;
            let l = i + 1;
            let r = nums.length - 1;
            // -4, -1, -1, 0, 1, 2 
            while (l < r) {
                const sum = nums[l] + nums[r];
                if (sum == required) {
                    res.push([num, nums[l], nums[r]]);
                    const cur = nums[l]
                    while (cur == nums[++l]);
                } else if (sum < required) {
                    l++;
                } else {
                    r--;
                }
            }
        }
        return res;
    }
}
