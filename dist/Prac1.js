"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//Return the total cost (price * quantity).
const calculateTotal = ({ price, quantity = 4 }) => {
    return price * quantity;
};
const prof = {
    name: "tasfia",
    age: 22,
    role: "admin",
    salary: 300000,
};
const getProfile = (profile) => {
    return `Name:${profile.name} ,role:${profile.role} `;
};
const user1 = {
    info: {
        address: {
            zipCode: "4566",
        },
    },
};
const getZipCode = (user) => {
    return user.info?.address?.zipCode ?? "00000";
};
// console.log(getZipCode(user1));
// prob-4
let secretValue = "typescript is awesome";
const upperValue = secretValue;
// console.log(upperValue.toUpperCase());
//prob-5
const logLength = (input) => {
    return input.length;
};
const product = { id: 101, name: "Keyboard", price: 50 };
const getProductProp = (obj, key) => {
    return obj[key];
};
console.log(product.name);
//prob-7
const Colors = {
    Primary: "RED",
    Secondary: "BLUE",
};
const setColor = (c) => {
    if (Colors.Secondary === c) {
        return true;
    }
    else {
        return false;
    }
};
const myDraft = { content: "Draft 1" };
//# sourceMappingURL=Prac1.js.map