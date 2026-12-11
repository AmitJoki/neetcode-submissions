class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length != t.length) return false;
        const count = {}
        for (const ch of s) {
            if (count[ch] == undefined) count[ch]=1
            else count[ch]++
        }
        for (const ch of t) {
            if (count[ch] == undefined) return false;
            count[ch]--;
            if (count[ch] < 0) return false;
        }
        return true
    }
}
