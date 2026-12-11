class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const map = {}
        for (const num of nums) {
            map[num] = map[num] || 0
            map[num]++
        }
        const entries = Object.entries(map)
        entries.sort(([, a], [, b]) => b - a)
        return entries.slice(0, k).map(([key, value]) => key);
    }
}
