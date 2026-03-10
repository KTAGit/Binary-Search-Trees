class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

class Tree {
  constructor(arr) {
    this.root = this.sortArr(arr);
  }

  sortArr(arr) {
    const sortedArr = [...new Set(arr.toSorted((a, b) => a - b))];
    return this.#buildTree(sortedArr, 0, sortedArr.length - 1);
  }

  #buildTree(arr, start, end) {
    if (start > end) return null;

    const mid = start + Math.floor((end - start) / 2);
    const rootNode = new Node(arr[mid]);

    rootNode.left = this.#buildTree(arr, start, mid - 1);
    rootNode.right = this.#buildTree(arr, mid + 1, end);
    return rootNode;
  }

  includes(value) {
    let currentNode = this.root;
    while (currentNode) {
      if (currentNode.data === value) {
        return true;
      } else if (currentNode.data > value) {
        currentNode = currentNode.left;
      } else if (currentNode.data < value) {
        currentNode = currentNode.right;
      }
    }
    return false;
  }

  insert(value) {
    if (!this.root) {
      this.root = new Node(value);
      return;
    }
    let currentNode = this.root;
    while (currentNode) {
      if (currentNode.data === value) {
        return;
      } else if (currentNode.data > value) {
        if (currentNode.left) {
          currentNode = currentNode.left;
        } else {
          currentNode.left = new Node(value);
          return;
        }
      } else if (currentNode.data < value) {
        if (currentNode.right) {
          currentNode = currentNode.right;
        } else {
          currentNode.right = new Node(value);
          return;
        }
      }
    }
  }

  findSucc(root) {
    let currentNode = root.right;
    while (currentNode !== null && currentNode.left !== null) {
      currentNode = currentNode.left;
    }
    return currentNode;
  }

  deleteItemHelper(root, value) {
    if (root === null) return;
    if (root.data > value) {
      root.left = this.deleteItemHelper(root.left, value);
    } else if (root.data < value) {
      root.right = this.deleteItemHelper(root.right, value);
    } else {
      if (root.left === null) {
        return root.right;
      }
      if (root.right === null) {
        return root.left;
      }
      let successor = this.findSucc(root);
      root.data = successor.data;
      root.right = this.deleteItemHelper(root.right, successor.data);
    }
    return root;
  }

  deleteItem(value) {
    if (this.root === null) {
      return;
    }
    this.root = this.deleteItemHelper(this.root, value);
  }

  levelOrderForEach(callback) {
    if (!callback) throw new Error("Callback is required!");
    if (!this.root) return;

    const queue = [];
    let currentNode = this.root;
    queue.push(currentNode);

    while (queue.length !== 0) {
      let node = queue.shift();
      callback(node.data);

      if (node.left !== null) {
        queue.push(node.left);
      }
      if (node.right !== null) {
        queue.push(node.right);
      }
    }
  }

  preOrderForEach(callback) {
    if (!callback) throw new Error("Callback is required!");

    traverse(this.root);
    function traverse(currentNode) {
      if (!currentNode) return;
      callback(currentNode.data);
      if (currentNode.left) {
        traverse(currentNode.left);
      }
      if (currentNode.right) {
        traverse(currentNode.right);
      }
    }
  }

  inOrderForEach(callback) {
    if (!callback) throw new Error("Callback is required!");

    traverse(this.root);
    function traverse(currentNode) {
      if (!currentNode) return;
      if (currentNode.left) {
        traverse(currentNode.left);
      }
      callback(currentNode.data);
      if (currentNode.right) {
        traverse(currentNode.right);
      }
    }
  }

  postOrderForEach(callback) {
    if (!callback) throw new Error("Callback is required!");

    traverse(this.root);
    function traverse(currentNode) {
      if (!currentNode) return;
      if (currentNode.left) {
        traverse(currentNode.left);
      }
      if (currentNode.right) {
        traverse(currentNode.right);
      }
      callback(currentNode.data);
    }
  }

  countHeight(node) {
    if (node === null) {
      return -1;
    }

    const leftHeight = this.countHeight(node.left);
    const rightHeight = this.countHeight(node.right);

    return Math.max(leftHeight, rightHeight) + 1;
  }

  height(value) {
    if (!value) return;
    let currentNode = this.root;

    while (currentNode) {
      if (currentNode.data === value) {
        return this.countHeight(currentNode);
      } else if (currentNode.data > value) {
        currentNode = currentNode.left;
      } else if (currentNode.data < value) {
        currentNode = currentNode.right;
      }
    }
    return undefined;
  }

  isBalancedHelper(node) {
    if (node === null) {
      return 0;
    }

    const leftHeight = this.isBalancedHelper(node.left);
    if (leftHeight === -1) return -1;

    const rightHeight = this.isBalancedHelper(node.right);
    if (rightHeight === -1) return -1;

    if (Math.abs(leftHeight - rightHeight) > 1) {
      return -1;
    }

    return 1 + Math.max(leftHeight, rightHeight);
  }

  isBalanced() {
    return this.isBalancedHelper(this.root) !== -1;
  }

  rebalance() {
    const values = [];

    traverse(this.root);
    function traverse(currentNode) {
      if (!currentNode) return;
      if (currentNode.left) {
        traverse(currentNode.left);
      }
      values.push(currentNode.data);
      if (currentNode.right) {
        traverse(currentNode.right);
      }
    }
    this.root = this.#buildTree(values, 0, values.length - 1);
    return this.root;
  }
}

module.exports = Tree;
