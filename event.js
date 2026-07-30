// let button = document.getElementById("btn-check");

// button.addEventListener("click", function() {
//     alert("Button clicked!") , console.log("Button clicked!");
// });


// let div = document.querySelector("#div");

// div.onmouseover = () => {
//     console.log(" You are under the purpole div now");
// }


let updateButton = document.getElementById("update-mode");
let currentMode = "light";

updateButton.addEventListener("click",()=> {
if (currentMode === "light") {
    currentMode = "dark";
    document.body.style.backgroundColor = "black";
}else {
    currentMode = "light";
    document.body.style.backgroundColor = "white";
}
})