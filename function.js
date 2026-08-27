// Create a function using the "function" keyword that takes a string as an argument & returns the number of vovels in the string .



function countVowels(str) {
    let count = 0;
    for(let vowel of str){
        if(vowel === 'a' || vowel === 'e' || vowel === 'i' || vowel === 'o' || vowel === 'u') {
            count++;
        }
    }
    console.log(`the number of vowels in the string ${str} is ${count}`);
}

countVowels("hello");


let arr = ["hello", "world", "javascript", "function", "array"];

arr.forEach((str,idx) => {
  console.log(str.toUpperCase(),idx);
});


let nums =[2,3,4,5,6];

nums.forEach((num)=>{
    console.log(num * num);
});



// arrow functions 
const sum = (a,b) => {
    return a+b;
}

sum(55,23);

// practice question 1 

function calculateDiscount(price, discountPercent) {
  var savings = price * (discountPercent / 100);
  return price - savings;
}


const calculateDiscountArrow = (price, discountPercent) => {
    let savings = price * discountPercent / 100;
    return price - savings;  
}

console.log(calculateDiscountArrow(100, 20));



// practice question 2
const users = [
  { name: "Rahul", age: 24, isActive: true },
  { name: "Amit", age: 17, isActive: true },
  { name: "Pooja", age: 29, isActive: false },
  { name: "Neha", age: 21, isActive: true },
  { name: "Vikas", age: 16, isActive: false }
];

const eligibleUsers = users.filter((user) => user.age >= 18 && user.isActive);
users.map((user) => `user ${user.name} is eligible`);
console.log(eligibleUsers);