/**
 * Definition for singly-linked list.
 * class ListNode {
 *     val: number
 *     next: ListNode | null
 *     constructor(val?: number, next?: ListNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.next = (next===undefined ? null : next)
 *     }
 * }
 */

function removeNthFromEnd(head: ListNode | null, n: number): ListNode | null {
    let curr:ListNode | null = head,
        prev:ListNode | null = null;
    let l = 0;
    while (curr){
        curr = curr.next;
        l++;
    }
    let keep = l - n;
    if (keep <= 0) return head ? head.next : null;
    curr = head;
    while (keep && curr){
        prev = curr;
        curr = curr.next;
        keep--;
    }
    prev.next = curr ? curr.next : null;
    return head;
};