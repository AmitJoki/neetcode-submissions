class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    generateBoxIndices() {
        const boxes = [];
        const startingPoints = []

        for (let i = 0; i < 9; i += 3) {
            for (let j = 0; j < 9; j += 3) {
                startingPoints.push([i, j]);
            }
        }
        for (const start of startingPoints) {
            const [i, j] = start;
            const box = []
            for (let l = i; l < i + 3; l++) {
                for (let k = j; k < j + 3; k++) {
                    box.push([l, k])
                }
            }
            boxes.push(box)
        }
        return boxes;
    }
    isValidSudoku(board) {
        const colMap = Array.from({ length: 9 }, () => ({}));
        const rowMap = Array.from({ length: 9 }, () => ({}));
        for (const box of this.generateBoxIndices()) {
            const map = {};
            for (const [i, j] of box) {
                const num = board[i][j];
                if (num === ".") continue;
                if (map[num]) return false;
                map[num] = true;
                if (colMap[i][num]) return false;
                colMap[i][num] = true;
                if (rowMap[j][num]) return false;
                rowMap[j][num] = true;
            }
        }
        return true;
    }
}
