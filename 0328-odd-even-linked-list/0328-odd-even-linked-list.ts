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

function oddEvenList(head: ListNode | null): ListNode | null {
    if (!head) return head;
    let oprev:ListNode | null = null;
    let ocurr:ListNode | null = head;
    let ecurr:ListNode | null = ocurr.next;
    let conx:ListNode | null = ocurr.next;
    while (ocurr && ecurr){
        ocurr.next = ecurr.next;
        oprev = ocurr;
        ocurr = ocurr.next;
        ecurr.next = ocurr?.next ?? null;
        ecurr = ecurr.next;
    }
    if (ocurr) ocurr.next = conx;
    else oprev.next = conx;
    return head;
};