// forEach loop and function 

// const num = [3,9,15,10,22,24,25,30];


// function square (val, index){
//     console.log(`item at index ${index} squared is :${val*val}`);
// };

// num.forEach(square);



//"Safe Username Generator"

let names = ["shubham","sonam","suraj","rohit","ajay","rakesh","rahul"];

function usernamcreator(val){
    console.log(`@${val}${val.length* val.length}${val.length + 3}${Math.random}`);
}

names.forEach(usernamcreator);