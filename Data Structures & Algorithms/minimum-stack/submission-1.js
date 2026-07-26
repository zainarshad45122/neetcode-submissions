class MinStack {
    constructor() {
        // Stores all values.
        this.stack = [];

        // Stores the minimum value at each position.
        this.minStack = [];
    }

    push(val) {
        // Add the new value to the main stack.
        this.stack.push(val);

        // If this is the first element,
        // it is automatically the minimum.
        if (this.minStack.length === 0) {
            this.minStack.push(val);
        } else {
            // Current minimum before inserting.
            const currentMin = this.minStack[this.minStack.length - 1];

            // Store the smaller of:
            // 1. Previous minimum
            // 2. New value
            this.minStack.push(Math.min(currentMin, val));
        }
    }

    pop() {
        // Remove the top element from both stacks
        // so they always stay synchronized.
        this.stack.pop();
        this.minStack.pop();
    }

    top() {
        // Return the top element.
        return this.stack[this.stack.length - 1];
    }

    getMin() {
        // The top of minStack is always
        // the minimum of the entire stack.
        return this.minStack[this.minStack.length - 1];
    }
}
