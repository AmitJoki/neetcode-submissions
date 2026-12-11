class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length) return false;
        const map = {};
        for (const ch of s) {
            if (map[ch]) map[ch]++;
            else map[ch] = 1;
        }
        for (const ch of t) {
            if (!map[ch]) return false;
            map[ch]--;
        }
        return true;
    }
}
