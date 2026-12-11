class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        const rowMap = Array.from({ length: 9 }, () => ({}));
        const colMap = Array.from({ length: 9 }, () => ({}));
        const squareMap = {};
        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                const num = board[r][c];
                if (num === ".") continue;
                const squareKey = [Math.trunc(r / 3), Math.trunc(c / 3)].join('');
                if (
                    rowMap[r][num] || colMap[c][num] || squareMap[squareKey]?.[num]
                ) return false;
                rowMap[r][num] = true;
                colMap[c][num] = true;
                squareMap[squareKey] = squareMap[squareKey] ?? {} 
                squareMap[squareKey][num] = true;
            }
        }
        return true;
    }
}
