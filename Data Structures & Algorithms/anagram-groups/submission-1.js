class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const map = {}
        for (const str of strs) {
            let sum = 0;
            for (const ch of str) {
                sum += ch.charCodeAt(0);
            }
            map[sum] = map[sum] || [];
            map[sum].push(str)
        }
        return Object.values(map);
    }
}
