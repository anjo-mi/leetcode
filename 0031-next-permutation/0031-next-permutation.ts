/**
 Do not return anything, modify nums in-place instead.
 */

// const getPerms = (nums:number[]):number[][] => {
//     if (!nums.length) return [[]];
//     const res:number[][] = []
//     const rems = getPerms(nums.slice(1));
//     const first = nums[0];
//     for (const rem of rems){
//         for (let i = 0 ; i <= rem.length ; i++){
//             res.push([...rem.slice(0,i), first, ...rem.slice(i)]);
//         }
//     }
//     const sorted = res.map(perm => perm.toString()).sort();
//     return sorted.map(perm => perm.split(',').map(Number));
// }

// function nextPermutation(nums: number[]): void {
//     const sortedPerms = getPerms(nums);
//     console.log(sortedPerms)
//     const strings = nums.toString();
//     for (let i = 0 ; i< sortedPerms.length - 1 ;i++){
//         console.log(sortedPerms[i].toString(), {strings})
//         if (strings === sortedPerms[i].toString()) {
//             for (let j = 0 ; j < nums.length ; j++){
//                 nums[j] = sortedPerms[i+1][j];
//             }
//             return;
//         }
//     }
//     for (let j = 0 ; j < nums.length ; j++){
//         nums[j] = sortedPerms[0][j];
//     }
// };

function nextPermutation(nums: number[]): void {
    let i = nums.length - 2;
    while (i >= 0 && nums[i] >= nums[i + 1]) i--;
    if (i >= 0) {
        let j = nums.length - 1;
        while (nums[j] <= nums[i]) j--;
        [nums[i], nums[j]] = [nums[j], nums[i]];
    }
    let l = i + 1, r = nums.length - 1;
    while (l < r) {
        [nums[l], nums[r]] = [nums[r], nums[l]];
        l++; r--;
    }
}