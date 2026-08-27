for (var firstNum = 1; firstNum <= 10; firstNum++) {
    for (var secondNum = 1; secondNum < 10; secondNum++) {
        console.log(firstNum + " times " + secondNum + " equals " + firstNum * secondNum);
    }
}

// Ternary operator

let age = 26;
let seenshort = age <= 21 ? "Itsabovea" : "its small";
console.log(seenshort);



// Practice queastion // guess the number

let game_num = 25 
let usernum = prompt("guess number between 1 to 100");

while(usernum != game_num){
usernum = prompt("you enterd wrong number . guess again : ");
if (usernum > game_num){
    alert("your number is greater than the game number");
}else if (usernum < game_num){
    alert("your number is smaller than the game number");
}
}
console.log("you guessed the correct number"); 

const scores = [45, 82, 90, 33, 67];
let totalScore = 0;

scores.forEach((val,idx)=>{
    totalScore += val; 
if(val >= 50){
    console.log(`student ${idx+1} has ${val} marks and it's passed`);
}else{
    console.log(`student ${idx+1} has ${val} marks and it's failed`);
}
});

console.log(`total score is ${totalScore}`)