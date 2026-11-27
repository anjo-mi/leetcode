// function rob(nums: number[], tookLast:boolean = false, loot:number=0): number {
//     if (!nums.length) return loot;
//     const house = nums[0];
//     let next = 0;
//     if (tookLast){
//         next = rob(nums.slice(1), false, loot)
//     }else{
//         next = Math.max(
//             rob(nums.slice(1), true, loot + house),
//             rob(nums.slice(1), false, loot)
//         )
//     }
//     return next;
// };

// function rob(nums: number[], i = 0, tookLast = false, memo: Record<string, number> = {}): number {
//     if (i >= nums.length) return 0;
//     const place = i + tookLast.toString();
//     if (place in memo) return memo[place];
//     const skip = rob(nums, i + 1, false, memo);
//     const take = tookLast ? 0 : nums[i] + rob(nums, i + 1, true, memo);
//     return memo[place] = Math.max(skip, take);
// }

function rob(nums: number[]): number {
    let prev = 0, curr = 0;
    for (const n of nums) [prev, curr] = [curr, Math.max(curr, prev + n)];
    return curr;
}