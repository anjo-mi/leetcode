/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     val: number
 *     left: TreeNode | null
 *     right: TreeNode | null
 *     constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.left = (left===undefined ? null : left)
 *         this.right = (right===undefined ? null : right)
 *     }
 * }
 */

function pathSum(root: TreeNode | null, tar: number): number[][] {
    if (!root) return [];
    if (tar - root.val === 0) if (!root.left && !root.right) return [[root.val]];
    const left = pathSum(root.left, tar - root.val);
    const right = pathSum(root.right, tar - root.val);
    const res:number[][] = [];
    for (const poss of left) res.push([root.val,...poss]);
    for (const poss of right) res.push([root.val,...poss]);
    return res;
};