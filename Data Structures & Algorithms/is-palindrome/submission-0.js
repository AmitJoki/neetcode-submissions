class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    charCodeOf(ch) {
        return ch.charCodeAt(0);
    }
    isAlphanum(ch) {
        const code = this.charCodeOf(ch);
        return (code >= this.charCodeOf('a') && code <= this.charCodeOf('z')) || (code >= this.charCodeOf('0') && code <= this.charCodeOf('9'));
    }
    isPalindrome(s) {
        s = s.toLowerCase()
        for (let i = 0, j = s.length - 1; 
            i < s.length && j >= 0 && i <= j;) {
                if (!this.isAlphanum(s[i])) {
                    i++; continue;
                }
                if (!this.isAlphanum(s[j])) {
                    j--;
                    continue;
                }
                if (s[i] !== s[j]) return false;
                i++;
                j--;
        }
        return true
    }
}
