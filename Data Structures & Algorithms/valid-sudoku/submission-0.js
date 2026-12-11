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
        for (const box of this.generateBoxIndices()) {
            const map = {};
            for (const [i, j] of box) {
                const num = board[i][j];
                if (num === ".") continue;
                if (map[num]) return false;
                map[num] = true;
                for (let k = 0; k < 9; k++) {
                    if (k == j) continue;
                    if (board[i][k] == num) return false;
                }
                for (let k = 0; k < 9; k++) {
                    if (k == i) continue;
                    if (board[k][j] == num) return false;
                }
            }
        }
        return true;
    }
}
