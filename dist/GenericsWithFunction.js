"use strict";
//GenericsWithFunction.ts
Object.defineProperty(exports, "__esModule", { value: true });
//normal
const CreateArrayWithStrings = (value) => [value];
const CreateArrayWithNumber = (value) => [value];
const CreateArrayWithUserObjects = (value) => [
    value,
];
//now using generic
const GenericArr = (value) => [value];
//also can be written with return function
// const GenericArr1 = <T>(value: T) => {
// 	return [value];
// };
// const arrString = CreateArrayWithStrings("apple");
// const arrNumber = CreateArrayWithNumber(222);
const arrString = GenericArr("apple");
const arrNumber = GenericArr(222);
console.log(arrString);
console.log(arrNumber);
//tuple
const ArrayWithTuple = (param1, param2) => [param1, param2];
//with tuple with generic
const GenericTuple = (param1, param2) => [param1, param2];
const arrNum = GenericTuple("mim", true);
console.log(arrNum);
//with obj
const addStudent = (studentInfo) => {
    return {
        ...studentInfo,
    };
};
const std1 = {
    name: "mim",
    id: 2,
    roll: 23,
};
const std2 = {
    name: "rim",
    subj: "english",
    roll: 23,
};
console.log(addStudent(std2));
const addStudent1 = (studentInfo) => {
    return {
        ...studentInfo,
    };
};
const std3 = {
    name: "mim",
    id: 2,
    roll: 23,
};
const std4 = {
    name: "rim",
    subj: "english",
    roll: 23,
};
console.log(addStudent(std2));
//# sourceMappingURL=GenericsWithFunction.js.map