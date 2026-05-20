"use strict";
//dynamically generalized
Object.defineProperty(exports, "__esModule", { value: true });
//type GenericArray<T> = Array<T>;
//const friends: string[] = ["mim", "rim"];
const friends = ["mim", "rim"];
const num = [1, 2, 3];
const bol = [true, false];
const point1 = [10, 20];
const point2 = ["10", "20"];
const point3 = [10, "20"];
// object type with generics
const userList = [
    {
        name: "mim",
        age: 25,
    },
    {
        name: "rim",
        age: 25,
    },
];
const developer = {
    name: "mim",
    age: 25,
};
const dev1 = {
    name: "mim",
    age: 25,
    mobile: {
        brand: "samsung",
        model: 3,
    },
};
console.log(dev1);
const dev = {
    name: "mim",
    age: 25,
    mobile: {
        brand: "samsung",
        model: 3,
    },
    bike: {
        noOfBike: 3,
    },
};
console.log(dev);
//# sourceMappingURL=Generics.js.map