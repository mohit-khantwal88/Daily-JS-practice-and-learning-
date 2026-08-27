// Everything is object in javascript is an object. An object is a collection of properties, and a property is an association between a name (or key) and a value. A value can be a function, which is then known as a method.


const ballpen = {
    name: "parker jotter standard CT ball pen ",
    color: "blue",
    rating : 4.7,
    Deal_of_the_day : true,
    MRP : 270,
    Disscount : "5%"
};

console.log(ballpen);

// this is turnery oparator 
 let age = prompt("Enter your age:");

age >= 18 ? console.log("you are audult") : console.log("you are not adult");

// practice question 

let usernumber = prompt("Enter your number: ");
if (usernumber % 5 === 0) {
    alert(usernumber + " is divisible by 5");
}else{
    alert(usernumber +    " is not divisible by 5")
}


// practice question 2 (for loop)

let sum = 0;
let n = prompt("Enter number for sum : ");
for (let i =1; i <= n; i++) {
    sum += i;
}
alert("sum=" + sum);