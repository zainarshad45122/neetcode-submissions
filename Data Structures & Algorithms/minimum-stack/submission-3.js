class MinStack {
    constructor() {

        this.stack = []

        this.minStack = []
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        this.stack.push(val)

        if(this.minStack.length==0) {
            this.minStack.push(val)
        } else {
            const currentMin = this.minStack[this.minStack.length-1];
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
