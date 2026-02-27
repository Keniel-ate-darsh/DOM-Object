let div = document.getElementById("myDiv");

let header = document.createElement("h1");
div.appendChild(header).textContent = "Welcome to DOM Homework";

let paragraph =  document.createElement("p");

div.appendChild(paragraph).textContent = "This is you first DOM homework assignment"

let unorderedList = document.createElement("ul");
div.appendChild(unorderedList)

let listItem = document.createElement("li");
listItem.textContent = "Yo"
unorderedList.appendChild(listItem)

let listItem1 = document.createElement("li");
listItem1.textContent = "Hello"
unorderedList.appendChild(listItem1)

let listItem2 = document.createElement("li");
listItem2.textContent = "Hey"
unorderedList.appendChild(listItem2)
// div.appendChild(unorderedList.appendChild(listItem,listItem1,listItem2))
