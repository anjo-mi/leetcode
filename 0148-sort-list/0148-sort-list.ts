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

function sortList(head: ListNode | null): ListNode | null {
    if (!head || !head.next) return head;
    const order:ListNode[] = [];
    let curr = head;
    while (curr){
        order.push(curr);;
        curr = curr.next;
    }
    order.sort((a,b) => a.val - b.val);
    for (var i = 0 ; i < order.length - 1 ; i++){
        order[i].next = order[i+1];
    }
    order[i].next = null;
    return order[0];
};