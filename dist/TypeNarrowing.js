"use strict";
//type guard
//typeof & in
Object.defineProperty(exports, "__esModule", { value: true });
const add = (num1, num2) => {
    if (typeof num1 === "number" && typeof num2 === "number") {
        return num1 + num2;
    }
    else {
        return num1.toString() + num2.toString();
    }
};
console.log(add(5, 6));
const guestUser = (user) => {
    if ("role" in user) {
        console.log(`${user.name} & with ${user.role}`);
    }
    else {
        console.log(user.name);
    }
};
// guestUser({ name: "Normal", role:"Admin" });
guestUser({ name: "Normal" });
//instance of
class Person {
    name;
    constructor(name) {
        this.name = name;
    }
    getHours(num) {
        console.log(`${num}`);
    }
}
class Student extends Person {
    roll;
    constructor(name, roll) {
        super(name);
        this.roll = roll;
    }
    doStudy(hours) {
        console.log(`he study ${hours} & ${this.roll}`);
    }
}
class Teacher extends Person {
    constructor(name) {
        super(name);
    }
    doTech(hours) {
        console.log(`he take class ${hours}`);
    }
}
//function true false
const isStudent = (user) => {
    return user instanceof Student;
};
const isTeacher = (user) => {
    return user instanceof Teacher;
};
//  with the function 
const Guest = (user) => {
    if (isTeacher(user)) {
        user.doTech(6);
    }
    else if (isStudent(user)) {
        user.doStudy(5);
    }
    else {
        user.getHours(5);
    }
};
// manually 
// const Guest = (user: Person)=>{
//     if (user instanceof Teacher) {
//         user.doTech(6)
//     }
//     else if (user instanceof Student) {
//         user.doStudy(5);
//     }
//     else {
//         user.getHours(5);
//     }
// }
const std1 = new Student("mim", 87);
const tch = new Teacher("rii");
Guest(std1);
//# sourceMappingURL=TypeNarrowing.js.map