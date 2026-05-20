"use strict";
//ternary , nullish coalescing operator
Object.defineProperty(exports, "__esModule", { value: true });
const age = 20;
const isAdult = age >= 18 ? "Yes, I am an adult." : "No, I am not an adult.";
console.log(isAdult);
const userName = 'mim';
const displayName = userName ?? "Guest";
console.log(displayName);
//# sourceMappingURL=Ternary.js.map