let shoppingList = [
    { name: "Банани", quantity: 5, purchased: false },
    { name: "Вода", quantity: 2, purchased: false },
    { name: "Чай", quantity: 1, purchased: true },
    { name: "Печиво", quantity: 3, purchased: false }
];
function displayList(list) {
    console.log("Список покупок:");
    
    console.log("\nНе куплено:");
    for (let i = 0; i < list.length; i++) {
        if (!list[i].purchased) {
            console.log(`- ${list[i].name}: ${list[i].quantity} шт.`);
        }
    }
    console.log("\nКуплено:");
    for (let i = 0; i < list.length; i++) {
        if (list[i].purchased) {
            console.log(`- ${list[i].name}: ${list[i].quantity} шт.`);
        }
    }
    
    console.log("-------------------\n");
}
function addItem(list, productName, quantity) {
    let found = false;
    
    for (let i = 0; i < list.length; i++) {
        if (list[i].name === productName) {
            list[i].quantity += quantity;
            console.log(`Оновлено: ${productName} - тепер ${list[i].quantity} шт.`);
            found = true;
            break;
        }
    }
    if (!found) {
        list.push({
            name: productName,
            quantity: quantity,
            purchased: false
        });
        console.log(`Додано новий продукт: ${productName} - ${quantity} шт.`);
    }
}

function purchaseItem(list, productName) {
    let found = false;
    
    for (let i = 0; i < list.length; i++) {
        if (list[i].name === productName) {
            list[i].purchased = true;
            console.log(`Продукт "${productName}" позначено як куплений.`);
            found = true;
            break;
        }
    }
    if (!found) {
        console.log(`Продукт "${productName}" не знайдено у списку.`);
    }
}
displayList(shoppingList);

addItem(shoppingList, "Кава", 2);
addItem(shoppingList, "Шоколад", 1);
addItem(shoppingList, "Банани", 3);

displayList(shoppingList);

purchaseItem(shoppingList, "Вода");
purchaseItem(shoppingList, "Кава");

displayList(shoppingList);