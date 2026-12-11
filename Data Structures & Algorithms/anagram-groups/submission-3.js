class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const map = {}
        for (const str of strs) {
            const count = Array(26).fill(0);
            for (const ch of str) {
                count[ch.charCodeAt(0) - 'a'.charCodeAt(0)]++
            }
            const key = count.join('#');
            map[key] = map[key] || []
            map[key].push(str)
        }
        return Object.values(map)
    }
}
