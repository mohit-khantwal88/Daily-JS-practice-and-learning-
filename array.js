/*For a given array with marks of students -> [85, 97, 44, 37, 76, 60]
Find the average marks of the entire class..*/

let sum = 0;
let marks = [85, 97, 44, 37, 76, 60];

for( let mark of marks){
     sum += mark;
     
};

console.log(`avg marks of class ${sum/marks.length}`);


/*For a given array with prices of 5 items -> [250, 645, 300, 900, 50]
All items have an offer of 10% OFF on them. Change the array to store final price after
applying offer */

let items = [250, 645, 300, 900, 50];

let discountedPrice = items.map((price)=>{
    return price * 0.9;
})

console.log(`discountedPrice after 10% off ${discountedPrice}`);


/* Task: You have an array representing the base prices of 4 products: [100, 500, 1200, 250]. An 18% GST needs to be added to each item. Modify the array so that each element stores its final price (Base Price + 18% GST).*/


let products = [100, 500, 1200, 250];
let discount = products.map((GST)=>{
return  GST * 1.18 ;
});
console.log (`price after 18% GST ${discount}`);



/* Practice Problem 2: Currency Conversion (USD to INR)Task: Given an array of item prices in US Dollars: [10, 25, 50, 100]. Convert every price into Indian Rupees (assume $1\text{ USD} = 83\text{ INR}$) and store the converted values back in the array. */

let Dollars = [10, 25, 50, 100];
let inINR = Dollars.map((INR)=>{
    return INR * 83;
})
console.log(`Dollers ${Dollars} in INR ${inINR}`);



/*You have recorded temperatures in Celsius: [0, 20, 30, 37, 100]. Convert all temperatures into Fahrenheit using the formula: $F = (C \times 1.8) + 32$, and store the new values in the array. */


let celsius =  [0, 20, 30, 37, 100];

let infahrenheit = celsius.map((C)=>{
    return  C * 1.8 + 32;
})
console.log(`celsius ${celsius} in Fahrenheit ${infahrenheit}`);





