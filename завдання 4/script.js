function findUnique(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] === arr[j]) {
                return false;
            }
        }
    }
    return true;
}

console.log(findUnique([2, 7, 7, 3, 4]));    
console.log(findUnique([2, 3, 4, 5, ]));   
console.log(findUnique([2, ,2]));          
console.log(findUnique([5]));                