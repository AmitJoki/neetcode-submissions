class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        const m = {}
        for (let i = 0; i < numbers.length; i++) {
            if (m[target - numbers[i]] != undefined) return [m[target - numbers[i]] + 1, i + 1];
            m[numbers[i]] = i;
        }
    }
}
