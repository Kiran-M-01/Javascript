// PROTOTYPE
// const employe = {
//  calcTax() {
//     console.log("tax rate is 30%");
//  },
// };
//  const martin = {
//     salary:50000,
//  };
//  martin.__proto__ = employe;

//  CLASS
class toyotaCar{
    constructor(kiran) {
        console.log("new object")
        this.tejas = kiran;
    }
    start() {
        console.log("start");
    }

    stop() {
        console.log("stop");
    }
}
let fortuner = new toyotaCar("thar"); 

// OINHERITANCE
class person {
    constructor(name){
        this.Name = name;
    }

    eat() {
        console.log("eat");
    }
    sleep() {
        console.log("sleep");
    }
    work() {
        console.log("nothing");
    }
}

class engineer extends person {
    constructor(name){
        super(name);
    
    }
   work() {
    super.eat();
    console.log("do work");
}
}
let kiranobj = new engineer("kiran");