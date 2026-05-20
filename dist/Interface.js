"use strict";
//interface uses only in object types
Object.defineProperty(exports, "__esModule", { value: true });
const user = {
    name: "John",
    age: 30,
    isAdmin: true,
};
const person = {
    name: "Alice",
    age: 25,
    isAdmin: false,
    role: "user",
};
const adda = (a, b) => a + b;
console.log(adda(5, 10)); // Output: 15
const add = (a, b) => a + b;
console.log(add(5, 10));
const names = ["Alice", "Bob", "Charlie"];
console.log(names[1]); // Output: Bob
const friends = ["Alice", "Bob", "Charlie"];
console.log(friends[0]); // Output: Alice
//# sourceMappingURL=Interface.js.map