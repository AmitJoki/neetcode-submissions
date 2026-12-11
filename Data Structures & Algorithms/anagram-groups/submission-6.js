class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const map = {};
        for (let str of strs) {
            const arr = new Array(26).fill(0);
            for (let ch of str) {
                arr[ch.charCodeAt(0) - 'a'.charCodeAt(0)]++;
            }
            const key = arr.join('#');
            if (!map[key]) map[key] = [str];
            else map[key].push(str);
        }
        return Object.values(map);
    }
}
