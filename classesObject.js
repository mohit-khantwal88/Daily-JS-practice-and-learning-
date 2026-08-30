class ToyotaCar {
    constructor(brand, model, year) {
        this.brand = brand;
        this.model = model;
        this.year = year;
        console.log("creating new object");
    }

    start() {
        console.log("engine was started");
    }

    stop(){
        console.log("engine was stopped")
    }

    setBrand(brand){
        this.brandName = brand;
    }

    indicatorRight(){
        console.log("indicator for right");
    }

    indicatorLeft(){
        console.log("indicator for left");
    }

    AC(){
        console.log("AC is on");
    }
}


let fortuner = new ToyotaCar("toyota", "fortuner", 2023); // constructor will be called automatically when object is created..
let innova = new ToyotaCar("toyota","innova", 2024); // constructor will be called automatically when object is created..



const student ={
    fulName: "John Doe",
    age: 24,
    marks : 90,
    printMarks : function(){
        console.log(this.marks);
    }
}


const employee1 = {
    className: "Software Engineer",
    calcTax: function() {
        console.log("Tax is 10% of salary");
    }
}


const employee2 = {
    salary: 100000,
};


employee2.__proto__ = employee1; // employee1 is child of employee2



class parent {
    hello () {
        console.log("hello ");
    }

}

class child extends parent {}
 let obj =  child();



 // practice question 


 let DATA = " secret information";
 class User {
    constructor(name, email, password) {
        this.name = name;
        this.email = email;
        this.password = password;
    }
    viewData() {
        console.log(`data = ${DATA}`);
    }
}

let student1 = new User("John Doe", "john@example.com", "password123");
let student2 = new User ("jane smith", "janesmith@354.com","241410");
 