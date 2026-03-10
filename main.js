const Tree = require("./index");

function arrWithRandomNum() {
  let count = 0;
  const arr = [];
  while (count < 10) {
    arr.push(Math.floor(Math.random() * 100) + 1);
    count++;
  }
  return arr;
}

const node = new Tree(arrWithRandomNum());

// Confirm that the tree is balanced by calling isBalanced().
console.log(node.isBalanced());

// Print out all elements in level, pre, post, and in order.
node.levelOrderForEach((n) => console.log(n));
node.preOrderForEach((n) => console.log(n));
node.inOrderForEach((n) => console.log(n));
node.postOrderForEach((n) => console.log(n));

// Unbalance the tree by adding several numbers whose value is more than 100.
node.insert(105);
node.insert(138);
node.insert(260);
node.insert(325);

// Confirm that the tree is unbalanced by calling isBalanced().
console.log(node.isBalanced());

// Balance the tree by calling rebalance().
console.log(node.rebalance());

// Confirm that the tree is balanced by calling isBalanced().
console.log(node.isBalanced());

// Print out all elements in level, pre, post, and in order.
node.levelOrderForEach((n) => console.log(n));
node.preOrderForEach((n) => console.log(n));
node.inOrderForEach((n) => console.log(n));
node.postOrderForEach((n) => console.log(n));
