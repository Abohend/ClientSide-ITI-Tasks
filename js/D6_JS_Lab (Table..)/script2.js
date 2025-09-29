
class ListNode {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
    }
    append(value) {
        const node = new ListNode(value);
        if (!this.head) {
            this.head = node;
            return;
        }
        let curr = this.head;
        while (curr.next) curr = curr.next;
        curr.next = node;
    }
    prepend(value) {
        const node = new ListNode(value);
        node.next = this.head;
        this.head = node;
    }
    delete(value) {
        if (!this.head) return;
        if (this.head.value == value) {
            this.head = this.head.next;
            return;
        }
        let curr = this.head;
        while (curr.next && curr.next.value != value) curr = curr.next;
        if (curr.next && curr.next.value == value) curr.next = curr.next.next;
    }
    toArray() {
        let arr = [];
        let curr = this.head;
        while (curr) {
            arr.push(curr.value);
            curr = curr.next;
        }
        return arr;
    }
}

const ll = new LinkedList();

function renderList() {
    const container = document.getElementById('ll-list');
    container.innerHTML = '';
    let arr = ll.toArray();
    arr.forEach((val, idx) => {
        const nodeDiv = document.createElement('div');
        nodeDiv.classList = "node";
        nodeDiv.textContent = val;
        container.appendChild(nodeDiv);
        if (idx < arr.length - 1) {
            const arrow = document.createElement('span');
            arrow.textContent = '→';
            arrow.classList = "arrow"
            container.appendChild(arrow);
        }
    });
}
    
function appendNode() {
    const val = document.getElementById('ll-value').value;
    if (val) {
        ll.append(val);
        renderList();
        document.getElementById('ll-value').value = '';
    }
}

function prependNode() {
    const val = document.getElementById('ll-value').value;
    if (val) {
        ll.prepend(val);
        renderList();
        document.getElementById('ll-value').value = '';
    }
}

function deleteNode() {
    const val = document.getElementById('ll-value').value;
    if (val) {
        ll.delete(val);
        renderList();
        document.getElementById('ll-value').value = '';
    }
}

renderList();