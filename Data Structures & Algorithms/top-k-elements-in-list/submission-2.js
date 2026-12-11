class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const map = {}, res = []
        for (const num of nums) {
            map[num] = map[num] || 0
            map[num]++
        }
        const arr = Array.from(new Array(nums.length + 1), () => []);
        for (const [k, v] of Object.entries(map)) {
            arr[v].push(k)
        }
        for (let i = nums.length; i >= 0 && k; i--) {
          for (const num of arr[i]) {
            res.push(num);
            k--;
          }
        }
  return res;
    }

}
