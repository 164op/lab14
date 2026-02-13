let cities = ["Ternopil", "Lviv", "Warsaw"];
let result = "";

for (let i = 0; i < cities.length; i++) {
    result += cities[i];
    if (i < cities.length - 1) {
        result += "*";
    }
}
console.log(result); 