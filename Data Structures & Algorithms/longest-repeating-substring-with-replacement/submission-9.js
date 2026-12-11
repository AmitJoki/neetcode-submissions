class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        let i = 0, j = 0, max = 0, maxf = 0;
        let map = {};
        while (j < s.length) {
            let windowSize = j - i + 1;
            map[s[j]] = (map[s[j]] || 0) + 1
            maxf = Math.max(maxf, map[s[j]]);
            if (windowSize - maxf <= k) {
                max = Math.max(windowSize, max);
                j++
            }
            else {
                map = {}
                i++
                j = i
            }
        }
        return max;
    }
}
