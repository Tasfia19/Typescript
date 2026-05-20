"use strict";
// Destructure
Object.defineProperty(exports, "__esModule", { value: true });
// Object Destructuring
const user = { name: { FirstName: "mim", middleName: "abc" }, age: 25 };
const { name: { FirstName }, } = user;
console.log(FirstName);
//ARRAY DESTRUCTURING
const numbers = [1, 2, 3, 4, 5];
const [A, BB, C] = numbers;
console.log(BB);
//# sourceMappingURL=Destructure.js.map