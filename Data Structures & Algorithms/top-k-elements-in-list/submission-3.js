class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const map = {};
        for (const num of nums) {
            if (!map[num]) map[num] = 1;
            else map[num]++;
        }
        const arr = Array.from({ length: nums.length + 1}, () => []);
        for (const [key, value] of Object.entries(map)) {
            arr[value].push(key);
        }
        return arr.flat().slice(-k);
    }
}
