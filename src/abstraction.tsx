//abstraction is a design pattern that allows you to hide the implementation details of a class and only expose the necessary information to the user.
//  This is done by creating an abstract class that defines the methods and properties that the user can access, while the implementation details are hidden in
// a separate class that extends the abstract class.

//without abstract class
// class Vehicle {
//     start(): void {
//         throw new Error("Method not implemented");
//     }
//     stop(): void {
//         throw new Error("Method not implemented");
//     }
// }

// class Car extends Vehicle {
//     start(): void {
//         console.log("Car started");
//     }
//     stop(): void {
//         console.log("Car stopped");
//     }
// }

// class Bike extends Vehicle {
//     start(): void {
//         console.log("Bike started");
//     }
//     stop(): void {
//         console.log("Bike stopped");
//     }
// }


//with abstract class
//idea pacci 
abstract class Vehicle {
    abstract start(): void; //abstract method ke override korte hobe child class gulo te
    abstract stop(): void; 
}
//implementation of abstract class Vehicle
class Car extends Vehicle {
    start(): void {
        console.log("Car started");
    }
    stop(): void {
        console.log("Car stopped");
    }
}

class Bike extends Vehicle {
    start(): void {
        console.log("Bike started");
    }
    stop(): void {
        console.log("Bike stopped");
    }
}
//abstraction use krle amra implementation details ke hide korte parbo and only necessary information ke user er kache expose korte parbo.
//instance create krle amra abstract class er method gulo ke call korte parbo but abstract class er instance create korte parbo na.
const car1 = new Car();
const bike1 = new Bike();
car1.start();
car1.stop();
bike1.start();
bike1.stop();
console.log(car1 instanceof Vehicle); //true
console.log(bike1 instanceof Vehicle); //true

//interface use krle amra abstraction er motoi implementation details ke hide korte parbo
// and only necessary information ke user er kache expose korte parbo but interface use krle amra multiple inheritance er motoi kaj korte parbo.

// interface IVehicle {
//     start(): void;
//     stop(): void;
// }

//implements use krle amra interface er method gulo ke implement korte parbo but interface er instance create korte parbo na.
// class Car1 implements IVehicle {
//     start(): void {
//         console.log("Car1 started");
//     }

//     stop(): void {
//         console.log("Car1 stopped");
//     }
// }

// class Bike1 implements IVehicle {
//     start(): void {
//         console.log("Bike1 started");
//     }
// }

//     stop(): void {
//         console.log("Bike1 stopped");
// }
// const car2 = new Car1();
// const bike2 = new Bike1();
// car2.start();
// car2.stop();
// bike2.start();
// bike2.stop();
// console.log(car2 instanceof IVehicle); //false karon interface er instance create korte parbo na
// console.log(bike2 instanceof IVehicle); //false karon interface er instance create korte parbo na