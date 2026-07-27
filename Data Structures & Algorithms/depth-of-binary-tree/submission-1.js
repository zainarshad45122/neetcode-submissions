/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    maxDepth(root) {
 // Empty tree has depth 0
        if (root === null) return 0;

        // Find depth of left subtree
        const leftDepth = this.maxDepth(root.left);

        // Find depth of right subtree
        const rightDepth = this.maxDepth(root.right);

        // Current node = 1 + deeper subtree
        return 1 + Math.max(leftDepth, rightDepth);
    }
}
