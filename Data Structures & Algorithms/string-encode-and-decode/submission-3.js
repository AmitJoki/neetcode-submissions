class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        return strs.map(s => `${s.length}#${s}`).join('');
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        const res = []
        let j, k;
        for (let i = 0; i < str.length;) {
            for (j = i; str[j] != '#'; j++);
            const digits = +str.substring(i, j);
            const end = j + 1 + digits;
            res.push(str.substring(j + 1, end));
            i = end;
        }
        return res;
    }
}
