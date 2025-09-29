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
  insert(value, prevValue) {
    const node = new ListNode(value);
    let curr = this.head;
    while (curr && curr.value != prevValue) curr = curr.next;
    if (curr) {
      node.next = curr.next;
      curr.next = node;
    }
  }
  pop() {
    if (!this.head) return null;
    if (!this.head.next) {
      const val = this.head.value;
      this.head = null;
      return val;
    }
    let curr = this.head;
    while (curr.next && curr.next.next) curr = curr.next;
    const val = curr.next.value;
    curr.next = null;
    return val;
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

function renderList(addedIdx = null, removedIdx = null) {
  const container = document.getElementById("ll-list");
  container.innerHTML = "";
  let arr = ll.toArray();
  arr.forEach((val, idx) => {
    const nodeDiv = document.createElement("div");
    nodeDiv.classList = "node";
    nodeDiv.textContent = val;
    container.appendChild(nodeDiv);
    if (addedIdx === idx) {
      setTimeout(() => nodeDiv.classList.add("added"), 10);
      setTimeout(() => nodeDiv.classList.remove("added"), 600);
    }
    if (idx < arr.length - 1) {
      const arrow = document.createElement("span");
      arrow.textContent = "→";
      arrow.classList = "arrow";
      container.appendChild(arrow);
    }
  });
  if (removedIdx !== null) {
    const nodes = container.querySelectorAll(".node");
    if (nodes[removedIdx]) {
      nodes[removedIdx].classList.add("removed");
      setTimeout(() => {
        renderList();
      }, 500);
    }
  }
}

function appendNode() {
  const val = document.getElementById("ll-value").value;
  if (val) {
    ll.append(val);
    renderList(ll.toArray().length - 1);
    document.getElementById("ll-value").value = "";
  }
}

function prependNode() {
  const val = document.getElementById("ll-value").value;
  if (val) {
    ll.prepend(val);
    renderList(0);
    document.getElementById("ll-value").value = "";
  }
}

function deleteNode() {
  const val = document.getElementById("ll-value").value;
  if (val) {
    let arr = ll.toArray();
    let idx = arr.indexOf(val);
    ll.delete(val);
    if (idx !== -1) {
      renderList(null, idx);
    } else {
      renderList();
    }
    document.getElementById("ll-value").value = "";
  }
}

function insertNode() {
  const val = document.getElementById("ll-value").value;
  const prevVal = document.getElementById("ll-prev-value").value;
  if (val && prevVal) {
    let arr = ll.toArray();
    let idx = arr.indexOf(prevVal) + 1;
    ll.insert(val, prevVal);
    renderList(idx);
    document.getElementById("ll-value").value = "";
    document.getElementById("ll-prev-value").value = "";
  }
}

function popNode() {
  let arr = ll.toArray();
  const val = ll.pop();
  if (val !== null) {
    renderList(null, arr.length - 1);
    setTimeout(() => alert(`Popped: ${val}`), 500);
  }
}

renderList();
