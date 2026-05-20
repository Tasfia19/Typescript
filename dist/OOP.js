"use strict";
//class
Object.defineProperty(exports, "__esModule", { value: true });
// class Animal{
//     name: string;
//     sound: string;
//     constructor(name: string, sound: string) {
//         this.name = name;
//         this.sound = sound;
//     }
// makeSound(){
// }
// }
// const dog = new Animal("dog", "ghe");
// console.log(dog.sound);
//parameter property
// class Animal {
// 	constructor(
// 		public name: string,
// 		public sound: string,
// 	) {}
// }
// const dog = new Animal("dog", "ghe");
// console.log(dog.name);
//Inheritance
class Parent {
    name;
    age;
    roll;
    constructor(name, age, roll) {
        this.name = name;
        this.age = age;
        this.roll = roll;
    }
    getWork() {
        console.log(`${this.name} is getting ${this.age}`);
    }
}
class Student extends Parent {
}
class Teacher extends Parent {
    address;
    constructor(name, age, roll, address) {
        super(name, age, roll);
        this.address = address;
    }
    // overriding parent method
    getWork() {
        console.log(`${this.name} is getting ${this.age} and lives in ${this.address}`);
    }
}
const std1 = new Student("mim", 23, 2);
const teacher1 = new Teacher("mim", 23, 2, "ctg");
teacher1.getWork();
// std1.getWork();
// console.log(std1.age)
//# sourceMappingURL=OOP.js.map