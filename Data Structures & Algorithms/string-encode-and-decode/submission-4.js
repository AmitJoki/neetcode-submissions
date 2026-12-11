class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        return strs.map(str => `${str.length}#${str}`).join('');
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
       const res = [];
       let i, j;
       for (i = 0; i < str.length;) {
         for (j = i + 1; str[j] !== '#'; j++);
         const length = +str.slice(i, j);
         res.push(str.slice(j + 1, j + length + 1));
         i = j + length + 1;
       }
       return res;
    }
}
