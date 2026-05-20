"use strict";
//type assertion
Object.defineProperty(exports, "__esModule", { value: true });
const a = "Hello, TypeScript!";
console.log(a.length); // Output: 18
const someValue = "This is a string";
// Type assertion using 'as' syntax
const strLength = someValue.length;
console.log(strLength); // Output: 18
// Type assertion using angle-bracket syntax
const strLength2 = someValue.length;
console.log(strLength2); // Output: 18
const result = myFunction(someValue);
console.log(result); // Output: 18
function myFunction(value) {
    console.log("The length of the string is: " + value.length);
    return value.length;
}
//# sourceMappingURL=TypeAssertion.js.map