class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let max = 0, i, j
        for (i = 0; i < s.length; i++) {
            const map = { [s[i]]: true };
            for (j = i + 1; j < s.length; j++) {
                if (map[s[j]]) break;
                else map[s[j]] = true
            }
            max = Math.max(max, j - i);
        }
        return max;
    }
}
