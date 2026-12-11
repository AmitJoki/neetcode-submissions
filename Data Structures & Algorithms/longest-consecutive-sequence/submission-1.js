class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const map = {}
        for (const num of nums) {
            map[num] = 1;
        }
        let max = 0;
        for (const num of nums) {
            if (map[num] && map[num] > 1) continue;
            let count = 1;
            let add = num, sub = num;
            while (map[++add]) { 
                map[add]++;
                count++;
            };
            while (map[--sub]) { 
                map[sub]++;
                count++
            };
            if (count > max) max = count;
        }
        return max;
    }
}
