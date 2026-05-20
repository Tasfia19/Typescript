"use strict";
//key of
Object.defineProperty(exports, "__esModule", { value: true });
const user = {
    id: 2,
    name: "mim",
};
const Product = {
    brand: "hp",
};
//same thing
// const objGeneric = <X,Y extends keyof X>(obj: X,key:Y) => {
const objGeneric = (obj, key) => {
    return obj[key];
};
const rslt = objGeneric(user, "name");
const asq = objGeneric(Product, "brand");
console.log(asq);
//# sourceMappingURL=KeyOf.js.map