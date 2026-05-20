//polymorphism is a concept in object-oriented programming that allows
//  objects of different classes to be treated as objects of a common superclass. 
// It enables a single interface to represent different underlying forms (data types). 
// In TypeScript, polymorphism can be achieved through method overriding and interfaces.
// //method overriding is a feature that allows a subclass to provide a specific implementation of a method that is already defined in its superclass.

class Shape {
    area(): number { //area method ke override korte hobe child class gulo te
        return 0;
    }
}

class Circle extends Shape {
    radius: number;
    constructor(radius: number) {
        super();//super() use krle amra parent class er constructor ke call korte parbo
        this.radius = radius; 
    }
    // area method ke override korechi Circle class e
    area(): number {
        return Math.PI * this.radius * this.radius;//area method ke override korechi Circle class e
    }
}

class Rectangle extends Shape {
    width: number;
    height: number;
    constructor(width: number, height: number) {
        super();
        this.width = width;
        this.height = height;
    }
    area(): number {
        return this.width * this.height;
    } 
}
//polymorphism a instance create krle amra parent class er method gulo ke call korte parbo but parent class er instance create korte parbo na.
//parent class er instance create krle amra child class er method gulo ke call korte parbo but child class er 
// instance create krle amra parent class er method gulo ke call korte parbo na.
const circle1 = new Circle(5);
const rectangle1 = new Rectangle(4, 6);
console.log("Circle area:", circle1.area());
console.log("Rectangle area:", rectangle1.area());


//encapsulation is a concept in object-oriented programming 
// that allows us to bundle data and methods that operate on that data within a single unit, 
// such as a class. 
// It helps to hide the internal details of an object and only expose necessary information to the outside world. 
// In TypeScript, encapsulation can be achieved using access modifiers like public, private, and protected.