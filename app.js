const myShoppingList = ["Apples", "Candy", "Milk", "Chocolate", "Bread", "Pizza", "Water", "Cookies", "Fish"];
const btnShow = document.querySelector("button");
const myList = document.querySelector("ol");

btnShow.addEventListener("click", () => {

for(let i = 0; i < myShoppingList.length; i++) {

    let listElement = document.createElement("li");
    listElement.innerText = myShoppingList[i];
    myList.appendChild(listElement);

   // console.log(myShoppingList[i])
    console.log(i + 1 + ". " +  myShoppingList[i])
}

})

console.log(myShoppingList[0])
console.log(myShoppingList.length)





/*console.log("hello from script");
// i++ on sama mis i +1
for(let i = 0; i < 8; i++) {
    console.log("hello from script");
}*/