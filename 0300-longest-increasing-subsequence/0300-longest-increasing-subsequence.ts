function lengthOfLIS(nums: number[]): number {
    const tails:number[] = [];
    for (const num of nums){
        let l = 0,
            r = tails.length;
        while (l < r){
            const m = Math.floor((r + l) / 2);
            if (tails[m] < num) l = m + 1;
            else r = m;
        }
        if (l === tails.length) tails.push(num);
        else tails[l] = num;
    }
    return tails.length;
};
