class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        const set = new Set()
        let i = 0, j = 0, max = 0;
        while (j < s.length) {
            if (!set.has(s[j])) {
                set.add(s[j]);
                j++;
                max = Math.max(max, set.size);
            } else {
                set.delete(s[i]);
                i++;
            }
        }
        return max;
    }
}
