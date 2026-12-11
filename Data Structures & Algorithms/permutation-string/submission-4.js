class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        if (s1.length > s2.length) return false;
        const map = {}
        for (const ch of s1) {
            map[ch] = (map[ch] || 0) + 1
        }
        for (let i = 0; i < s2.length; i++) {
            let dup = {...map};
            let j = i;
            for (;j < i + s1.length; j++) {
                if (dup[s2[j]] != undefined && dup[s2[j]] > 0) {
                    dup[s2[j]]--;
                } else {
                    break;
                }
            }
            if (j - i == s1.length) return true;
        }
        return false;
    }
}
