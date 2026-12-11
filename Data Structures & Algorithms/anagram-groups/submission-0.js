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
            map[str] = sum;
        }
        return Object.values([...new Set(Object.values(map))].reduce((arr, val) => {
            if (arr[val] == undefined) arr[val] = []
            for (const str of strs) {
                if (map[str] == val) arr[val].push(str)
            }
            return arr
        }, {}));   
    }
}
