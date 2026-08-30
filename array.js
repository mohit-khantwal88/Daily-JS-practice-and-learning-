

// Practice with Gemini bsic to advanced leval .

const names = ["alice", "bob", "charlie", "danielle"];

names.forEach((naam) => {
    let capitalized = naam[0].toUpperCase() + naam.slice(1);
    console.log(capitalized);
});


// practice question 2 

const prices = [19.99, 4.5, 120.0, 15.25];

let totalPrice = 0;
prices.forEach((price,idx)=>{
    totalPrice += price;
    console.log(`item ${idx + 1}: $${price}`)
})
console.log(`total price is ${totalPrice}`)



// Practice qustion 3 

const users = [
  { id: 1, name: "Sam", isActive: false },
  { id: 2, name: "Alex", isActive: true },
  { id: 3, name: "Taylor", isActive: false }
];


users.forEach((user,idx,arr)=>{
    arr[idx].isActive = true;
    arr[idx].lastupdated = Date.now();
});
console.log(users);

// prectice question 4 

const transactions = [
  "groceries", "dining", "groceries", "utilities", 
  "dining", "groceries", "transport"
];


let counts = {};
transactions.forEach((item , idx)=>{

})




// map practice 

const numbers = [2, 5, 8, 10];

let tripeld = numbers.map((num)=>{
    return num * 3;
})
console.log(tripeld);


// map question 2 

const users = [
  { id: 101, username: "rahul" },
  { id: 102, username: "priya" },
  { id: 103, username: "amit" }
];


let userTags = users.map((val)=>{
    return `@${val.username}#${val.id}`
});
console.log(userTags);



// Practice question 3 

const products = [
  { name: "Notebook", price: 50 },
  { name: "Pen", price: 10 },
  { name: "Bag", price: 400 }
];

let updatedProducts = products.map((item)=>{
   return {
    name : item.name,
    price : item.price * 1.18
   };
});

console.log(updatedProducts);



//filter question prectice with gemini
//question one is here 

const transactions = [450, -120, 80, -30, 990, -5];

const positiveTransactions = transactions.filter((val)=>{
return val >= 0;
});

console.log(positiveTransactions);

// Pracite question 2 

const inventory = [
  { name: "Mechanical Keyboard", price: 95, inStock: true },
  { name: "Gaming Mouse", price: 45, inStock: true },
  { name: "USB-C Cable", price: 15, inStock: false },
  { name: "4K Monitor", price: 320, inStock: true },
  { name: "Desk Mat", price: 25, inStock: false }
];

const premiumAvailableItems = inventory.filter((item)=>{
       return item.inStock === true && item.price >= 50;
})

console.log(premiumAvailableItems)


// practice for reduce 
// pracitce question one 

const cartPrices = [25, 40, 15, 120];

const totalBill = cartPrices.reduce((acc,cur)=>{
   return  acc + cur;
},0);

console.log(totalBill);