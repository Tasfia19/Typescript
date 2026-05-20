"use strict";
// arrow function ,normal function
Object.defineProperty(exports, "__esModule", { value: true });
// function add(num1, num2) {
//     return num1 + num2;
// }
function add(a, b) {
    return a + b;
}
//arrow function
const addArrow = (a, b) => a + b;
console.log(addArrow(5, 2));
//function with no return type
function printName(name) {
    console.log(name);
}
//function with never return type
function throwError(message) {
    throw new Error(message);
}
//function with method
//object =>function declare which is called method
const user = {
    name: "John",
    age: 30,
    greet(value) {
        const a = this.name + value;
        return a;
    },
};
console.log(user.greet("Welcome to TypeScript!"));
//with loop which is also called callback function
const numbers = [1, 2, 3, 4, 5];
const sq = numbers.map((e) => e * e);
console.log(sq);
//# sourceMappingURL=Function.js.map