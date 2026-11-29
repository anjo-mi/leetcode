function isValidSudoku(board: string[][]): boolean {
    const checkRows = (arr:string[][]):boolean => {
        for (const row of arr){
            const v = new Set<string>();
            for (const num of row){
                if (v.has(num)) return false;
                if (num !== '.') v.add(num);
            }
        }
        return true;
    }

    const checkCols = (arr:string[][]):boolean => {
        for (let c = 0 ; c < arr.length ; c++){
            const v = new Set<string>();
            for (let r = 0 ; r < arr.length ; r++){
                const num = arr[r][c];
                if (v.has(num)) return false;
                if (num !== '.') v.add(num);
            }
        }
        return true;
    }

    const checkSquares = (arr:string[][]):boolean => {
        for (let j = 0 ; j <= 6 ; j+= 3){
            for (let i = 0; i <= 6; i += 3) {
                const set = new Set<string>();
                for (let col = i; col < i + 3; col++) {
                    for (let row = j ; row < j+3 ; row++) {
                        if (set.has(arr[row][col])) return false;
                        if (arr[row][col] !== '.') set.add(arr[row][col]);
                    }
                }
            }
        }
        return true;
    }
    return checkRows(board) && checkCols(board) && checkSquares(board)
};