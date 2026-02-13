let numbers = [2,3,4,5]
let result1 = 1;

for (let i = 0; i < numbers.length; i++) {
    result1 *= numbers[i];
}
console.log("Добуток (for):", result1); 

let result2 = 1;
let i = 0;

while (i < numbers.length) {
    result2 *= numbers[i];
    i++;
}

console.log("Добуток (while):", result2);   