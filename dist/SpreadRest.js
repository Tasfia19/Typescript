"use strict";
//spread & rest operator
Object.defineProperty(exports, "__esModule", { value: true });
const a = [1, 2, 3];
const b = [4, 5, 6];
a.push(...b); //spread operator
// console.log(a);
const c = [2, 3, 6];
b.push(...c);
// console.log(b);
const d = [...a, ...b]; //spread operator
console.log(d);
//object
const obj1 = { name: "mim", age: 25 };
const obj2 = { name: "rim", roll: 23 };
const obj3 = { ...obj1, ...obj2 }; //spread operator
console.log(obj3);
//rest operator
const invite = (friend1, friend2) => {
    console.log(`I am inviting ${friend1} and ${friend2} to the party!`);
};
invite("mim", "rim");
//rest operator which binds all in one
const inviteAll = (...friends) => {
    // const friendList = friends.join(", ");
    // console.log(`I am inviting ${friendList} to the party!`);
    friends.forEach((friend) => console.log(`I am inviting ${friend} to the party!`));
};
inviteAll("mim", "rim", "dfgsd", "dsfdsf");
//# sourceMappingURL=SpreadRest.js.map