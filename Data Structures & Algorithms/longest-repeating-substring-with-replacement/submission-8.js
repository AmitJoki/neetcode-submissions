class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        let i = 0, j = 0, max = 0;
        let arr = Array(26).fill(0);
        while (j < s.length) {
            let windowSize = j - i + 1;
            const idx = s[j].charCodeAt(0) - 'A'.charCodeAt(0);
            arr[idx]++
            if (windowSize - Math.max.apply(null, arr) <= k) {
                max = Math.max(windowSize, max);
                j++
            }
            else {
                arr = Array(26).fill(0);
                i++
                j = i
            }
        }
        return max;
    }
}
