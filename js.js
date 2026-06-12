let myarr=[{name: "John", age: 25},
{name: "Jane", age: 30},
{name: "Jim", age: 35},
{name: "Jill", age: 28} ];







let taskOne = document.getElementById("task-one");
function rondomName() {
    let arrname=["ahmed","ali","hassan","sara","nora","fatima","mohamed","youssef","omar","layla"];
    
    let randomIndex = Math.floor(Math.random() * arrname.length);
    taskOne.innerHTML = arrname[randomIndex];
}



function taskTwo() {
let dateday = new Date();
let day = dateday.getDate();
let time = dateday.getHours();
let myelement = document.getElementById("task-two");
myelement.innerHTML = "Today is " + day + " and the current time is " + time;

}




function taskThree() {
let prom = prompt("Please enter your Email:");
let myEle=prom.indexOf("@");
if (myEle === 0) {
alert("Please enter a valid email address");


}
else {;
if (conditions = myEle > 0 && myEle < prom.length - 1) {
    alert("Valid Email");
}
else {
    alert("Please enter a valid email address");

}
}
}


function taskFour() {
let myarr=[5, 10, 15, 20, 25, 30];
let sum=0
let re=myarr.forEach(function(item, index) {
sum += item;
}
)
document.getElementById("taskfour").innerHTML = "The sum of the array is: " + sum;
}


function taskFive() {

let products = [
    { name: "Laptop", price: 1000 },
    { name: "Smartphone", price: 500 },
    { name: "Tablet", price: 300 }
];
let totalPrice = 0;
for (let i = 0; i < products.length; i++) {
totalPrice += products[i].price;
}
document.getElementById("taskfive").innerHTML = "The total price of the products is: $" + totalPrice;
}



function taskSix() {
let myarr = [60, 100,10,15,85];


let mySortedArr = myarr.sort(function(a, b) {
    return b-a;
});
document.getElementById("tasksix").innerHTML = "The sorted array in descending order is: " + mySortedArr.join(", ");
if(mySortedArr[0]<=100) {
    document.getElementById("tasksix").innerHTML += "<br>The largest number is: " + mySortedArr[0];
}

let f=mySortedArr.filter(function(item) {



return item<=60

})

document.getElementById("tasksix").innerHTML+=`<br>Numbers less than or equal to 60: ${f.join(", ")}`
}


function taskSeven() {

let myf=myarr.shift()

console.log(myf);

document.getElementById("taskseven").innerHTML = "The first object in the array is: " + myf.name+"age: " + myf.age;
}

function addUser() {

let newName = prompt("Enter the name of the new user:");
let newAge = prompt("Enter the age of the new user:");

myarr.unshift({name: newName, age: newAge});

taskSeven

}


function searchLeangth() {



let result = myarr.filter(function(item) {
return item.name.length > 3;

})
console.log(result);
document.getElementById("taskseven").innerHTML += "<br>Users with names longer than 3 characters: " + result.length;

}


function searchName() {
let searchName = prompt("Enter the name to search for:");
let result = myarr.filter(function(item) {
return item.name === searchName;
});

document.getElementById("taskseven").innerHTML += "<br>Users with the name " + searchName + ": " + result.length;





}





function fillterAge() {

let ageLimit = prompt("Enter the age limit to filter users:");
let filteredUsers = myarr.filter(function(item) {
    return item.age < ageLimit;
});
console.log(filteredUsers);
document.getElementById("taskseven").innerHTML += "<br>Users with age less than " + ageLimit + ": " + filteredUsers.length;

}


function taskEight() {
myV=/^[a-zA-Z]{1,10}@[a-zA-Z]{2,10}\.[a-zA-Z]{2,5}$/;

let name = prompt("Enter your name:");
let phone = prompt("Enter your phone number:");
let number = prompt("Enter your number:");
let email = prompt("Enter your email:");







if (myV.test(email)) {
    alert("Valid email address.");
} else {
    alert("Invalid email address.");
}

}