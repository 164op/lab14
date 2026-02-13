function findMin() {
    if (arguments.length === 0) {
        return undefined;
    }
    let min = arguments[0];
    for (let i = 1; i < arguments.length; i++) {
        if (arguments[i] < min) {
            min = arguments[i];
        }
    }
    return min;
}
console.log(findMin(2, 4, 5, -6)); 
console.log(findMin(-7, 2, 9)); 