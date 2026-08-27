class ToyotaCar {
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


let fortuner = new ToyotaCar();
fortuner.setBrand("Fortuner");
let innova = new ToyotaCar();
innova.setBrand("Innova");