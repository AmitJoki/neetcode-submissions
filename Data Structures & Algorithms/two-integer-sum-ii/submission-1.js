class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(n, target) {
        let i, j;
        for (i = 0; i < n.length; i++) {
            const complement = target - n[i];
            for (j = i + 1; j < n.length && n[j] != complement; j++);
            if (j != n.length) return [i + 1, j + 1];
        }
    }
}
